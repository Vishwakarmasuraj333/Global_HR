"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EmeraldSphereFallback,
  WebGLErrorBoundary,
  detectWebGLSupport,
  prefersReducedMotion,
} from "@/components/three/WebGLErrorBoundary";

/* --------------------------------------------------------------------------
   GLSL Shaders — High-Luminance Organic Emerald Particle Sphere
   Faithfully recreates reference Images 1 & 2 (crisp mint-white crests,
   rich emerald turbulence tendrils, additive silk aurora ribbons)
   -------------------------------------------------------------------------- */
const SPHERE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uMorph;

  attribute float aSeed;
  attribute float aLayer;
  attribute float aSize;

  varying float vIntensity;
  varying float vRim;
  varying float vLayer;

  float fbmWave(vec3 p, float t) {
    float n = 0.0;
    n += sin(p.x * 2.4 + t * 0.72) * cos(p.y * 2.1 - t * 0.58) * 0.42;
    n += sin(p.z * 3.1 - t * 0.65) * cos(p.x * 2.7 + t * 0.44) * 0.28;
    n += sin((p.x + p.y + p.z) * 4.2 + t * 1.12) * 0.14;
    n += cos((p.x - p.z) * 5.6 - t * 0.90) * 0.09;
    return n;
  }

  void main() {
    vec3 dir = normalize(position);
    float baseR = length(position);
    float t = uTime * 0.58;

    float wave = fbmWave(dir * 1.5, t + aSeed * 1.2);

    // Expressive organic lateral plumes like Image 1
    float lateralBand = pow(abs(dir.x), 2.8) * (1.0 - abs(dir.y) * 1.05);
    float tendril = max(0.0, lateralBand) * (0.40 + 0.30 * sin(t * 1.3 + aSeed * 9.0 + dir.y * 5.0));

    vec3 pointerDir = normalize(vec3(uPointer.x * 1.2, uPointer.y * 1.2, 1.0));
    float pointerPull = pow(max(0.0, dot(dir, pointerDir)), 3.6) * 0.24;

    float disp = 0.0;
    if (aLayer < 0.5) {
      disp = wave * 0.26 + tendril * 0.62 + pointerPull;
    } else if (aLayer < 1.5) {
      disp = wave * 0.18 + sin(dir.y * 10.0 - t * 2.0) * 0.065 + sin(dir.x * 8.0 + t * 1.5) * 0.045;
    } else {
      disp = wave * 0.46 + sin(t * 0.65 + aSeed * 12.0) * 0.22;
    }

    vec3 transformed = dir * (baseR + disp + uMorph * 0.28 * sin(aSeed * 6.28));

    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vec3 normalView = normalize(normalMatrix * dir);
    float rim = 1.0 - max(0.0, abs(normalView.z));
    vRim = pow(rim, 1.4);

    float crest = smoothstep(-0.22, 0.48, wave + tendril * 0.85 + pointerPull);
    vIntensity = clamp(crest * 0.72 + vRim * 0.95 + 0.28, 0.0, 1.45);
    vLayer = aLayer;

    // Larger, sharper glowing particle sprites visible on both GPU and software WebGL
    float distAtten = 280.0 / max(1.0, -mvPosition.z);
    float ptSize = aSize * distAtten * uPixelRatio * 0.025;
    gl_PointSize = clamp(ptSize * (0.95 + crest * 0.65), 1.8, 9.5);
  }
`;

const SPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uIsSky;
  varying float vIntensity;
  varying float vRim;
  varying float vLayer;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.04, d);
    float sparkle = smoothstep(0.22, 0.0, d);

    vec3 col;
    float alpha = core;

    if (uIsSky > 0.5) {
      vec3 deepOcean = vec3(0.027, 0.349, 0.522);   // #075985 rich navy-sky shadow
      vec3 skyBlue   = vec3(0.008, 0.518, 0.780);   // #0284C7 vivid sky
      vec3 brightSky = vec3(0.220, 0.741, 0.973);   // #38BDF8 luminous cyan crest

      col = mix(deepOcean, skyBlue, smoothstep(0.18, 0.68, vIntensity));
      col = mix(col, brightSky, smoothstep(0.72, 1.22, vIntensity) * 0.85 + sparkle * 0.35);

      if (vLayer < 0.5) {
        alpha *= (0.64 + vIntensity * 0.36);
      } else if (vLayer < 1.5) {
        alpha *= (0.42 + vRim * 0.52);
      } else {
        alpha *= (0.50 + vIntensity * 0.36);
      }
    } else {
      vec3 emerald   = vec3(0.000, 0.784, 0.459);   // #00C875
      vec3 neonGreen = vec3(0.224, 1.000, 0.533);   // #39FF88
      vec3 softMint  = vec3(0.840, 1.000, 0.900);   // #D6FFE6

      col = mix(emerald, neonGreen, smoothstep(0.22, 0.78, vIntensity));
      col = mix(col, softMint, smoothstep(0.76, 1.28, vIntensity) * 0.85 + sparkle * 0.35);

      if (vLayer < 0.5) {
        alpha *= (0.58 + vIntensity * 0.42);
      } else if (vLayer < 1.5) {
        alpha *= (0.34 + vRim * 0.56);
      } else {
        alpha *= (0.38 + vIntensity * 0.35);
      }
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

const RIBBON_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 p = position;
    float w1 = sin(p.x * 1.3 + uTime * 0.55 + p.z * 0.8) * 0.38;
    float w2 = cos(p.y * 1.8 - uTime * 0.48 + p.x * 0.6) * 0.22;
    p.y += w1;
    p.z += w2;
    vWave = clamp((w1 + w2) * 0.8 + 0.55, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uIsSky;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float edgeFade = sin(vUv.x * 3.14159265) * sin(vUv.y * 3.14159265);
    float gridY = abs(sin(vUv.y * 96.0));
    float strands = smoothstep(0.72, 0.99, gridY);
    float shimmer = 0.62 + 0.38 * vWave;

    vec3 c1 = uIsSky > 0.5 ? vec3(0.027, 0.349, 0.522) : vec3(0.02, 0.48, 0.25);
    vec3 c2 = uIsSky > 0.5 ? vec3(0.008, 0.518, 0.780) : vec3(0.00, 0.82, 0.48);
    vec3 c3 = uIsSky > 0.5 ? vec3(0.055, 0.647, 0.914) : vec3(0.32, 1.00, 0.60);
    vec3 col = mix(c1, c2, vWave);
    col = mix(col, c3, strands * 0.72);

    float alpha = edgeFade * (0.20 + strands * 0.72) * shimmer * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

interface ParticleSceneProps {
  isMobile: boolean;
  isSky: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}

function OrganicSphereGroup({ isMobile, isSky, pointerRef, scrollRef }: ParticleSceneProps) {
  const groupRef = React.useRef<THREE.Group>(null);
  const ring1Ref = React.useRef<THREE.Mesh>(null);
  const ring2Ref = React.useRef<THREE.Mesh>(null);
  const starsRef = React.useRef<THREE.Points>(null);
  const pointerTargetRef = React.useRef(new THREE.Vector2(0, 0));
  const { gl } = useThree();

  const {
    sphereGeo,
    sphereMat,
    ribbonGeo1,
    ribbonMat1,
    ribbonGeo2,
    ribbonMat2,
    starsGeo,
    starsMat,
    ringGeo1,
    ringGeo2,
    ringMat1,
    ringMat2,
  } = React.useMemo(() => {
    const coreCount = isMobile ? 3800 : 9600;
    const shellCount = isMobile ? 1600 : 3800;
    const emberCount = isMobile ? 260 : 600;
    const total = coreCount + shellCount + emberCount;

    const positions = new Float32Array(total * 3);
    const seeds = new Float32Array(total);
    const layers = new Float32Array(total);
    const sizes = new Float32Array(total);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    let idx = 0;

    const pseudoRand = (n: number) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };

    for (let i = 0; i < coreCount; i++, idx++) {
      const y = 1 - (i / (coreCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i + pseudoRand(i) * 0.25;
      const r = 1.98 + (pseudoRand(i + 17) - 0.5) * 0.2;
      positions[idx * 3] = Math.cos(theta) * radiusAtY * r;
      positions[idx * 3 + 1] = y * r;
      positions[idx * 3 + 2] = Math.sin(theta) * radiusAtY * r;
      seeds[idx] = pseudoRand(i + 99);
      layers[idx] = 0.0;
      sizes[idx] = 0.95 + pseudoRand(i + 31) * 1.45;
    }

    const latSteps = isMobile ? 36 : 56;
    const lonSteps = isMobile ? 44 : 68;
    let shellPlaced = 0;
    for (let lat = 0; lat < latSteps && shellPlaced < shellCount; lat++) {
      const phi = ((lat + 0.5) / latSteps) * Math.PI;
      for (let lon = 0; lon < lonSteps && shellPlaced < shellCount; lon++) {
        const theta = (lon / lonSteps) * Math.PI * 2;
        const r = 2.62;
        positions[idx * 3] = Math.sin(phi) * Math.cos(theta) * r;
        positions[idx * 3 + 1] = Math.cos(phi) * r;
        positions[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
        seeds[idx] = pseudoRand(idx + 201);
        layers[idx] = 1.0;
        sizes[idx] = 0.72 + pseudoRand(idx + 41) * 0.65;
        idx++;
        shellPlaced++;
      }
    }

    for (let i = 0; i < emberCount && idx < total; i++, idx++) {
      const theta = pseudoRand(idx * 1.3) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRand(idx * 2.1) - 1);
      const r = 2.3 + pseudoRand(idx * 3.7) * 1.5;
      positions[idx * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[idx * 3 + 1] = Math.cos(phi) * r;
      positions[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
      seeds[idx] = pseudoRand(idx + 55);
      layers[idx] = 2.0;
      sizes[idx] = 1.1 + pseudoRand(idx + 77) * 1.7;
    }

    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(positions.slice(0, idx * 3), 3));
    sGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds.slice(0, idx), 1));
    sGeo.setAttribute("aLayer", new THREE.BufferAttribute(layers.slice(0, idx), 1));
    sGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes.slice(0, idx), 1));

    const sMat = new THREE.ShaderMaterial({
      vertexShader: SPHERE_VERTEX_SHADER,
      fragmentShader: SPHERE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uMorph: { value: 0 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rGeo1 = new THREE.PlaneGeometry(9.2, 2.4, 72, 24);
    const rMat1 = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: isSky ? 0.88 : 0.92 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rGeo2 = new THREE.PlaneGeometry(8.4, 2.1, 64, 20);
    const rMat2 = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 1.8 },
        uOpacity: { value: isSky ? 0.72 : 0.7 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const starCount = isMobile ? 320 : 720;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (pseudoRand(i * 3.1 + 11) - 0.5) * 18;
      starPos[i * 3 + 1] = (pseudoRand(i * 5.7 + 23) - 0.5) * 12;
      starPos[i * 3 + 2] = -2 - pseudoRand(i * 7.3 + 47) * 10;
    }
    const stGeo = new THREE.BufferGeometry();
    stGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stMat = new THREE.PointsMaterial({
      color: new THREE.Color(isSky ? "#0369A1" : "#A7FFC9"),
      size: isSky ? 0.072 : 0.042,
      transparent: true,
      opacity: isSky ? 0.65 : 0.52,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rg1 = new THREE.TorusGeometry(2.85, 0.013, 10, 140);
    const rm1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isSky ? "#0284C7" : "#39FF88"),
      transparent: true,
      opacity: isSky ? 0.58 : 0.42,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    const rg2 = new THREE.TorusGeometry(3.25, 0.009, 10, 140);
    const rm2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isSky ? "#0EA5E9" : "#00C875"),
      transparent: true,
      opacity: isSky ? 0.46 : 0.3,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    return {
      sphereGeo: sGeo,
      sphereMat: sMat,
      ribbonGeo1: rGeo1,
      ribbonMat1: rMat1,
      ribbonGeo2: rGeo2,
      ribbonMat2: rMat2,
      starsGeo: stGeo,
      starsMat: stMat,
      ringGeo1: rg1,
      ringGeo2: rg2,
      ringMat1: rm1,
      ringMat2: rm2,
    };
  }, [isMobile, isSky, gl]);

  React.useEffect(() => {
    return () => {
      sphereGeo.dispose();
      sphereMat.dispose();
      ribbonGeo1.dispose();
      ribbonMat1.dispose();
      ribbonGeo2.dispose();
      ribbonMat2.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
    };
  }, [
    sphereGeo,
    sphereMat,
    ribbonGeo1,
    ribbonMat1,
    ribbonGeo2,
    ribbonMat2,
    starsGeo,
    starsMat,
    ringGeo1,
    ringGeo2,
    ringMat1,
    ringMat2,
  ]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scrollProgress = scrollRef.current;

    sphereMat.uniforms.uTime.value = t;
    pointerTargetRef.current.set(pointerRef.current.x, pointerRef.current.y);
    sphereMat.uniforms.uPointer.value.lerp(pointerTargetRef.current, 0.06);
    sphereMat.uniforms.uMorph.value = THREE.MathUtils.lerp(
      sphereMat.uniforms.uMorph.value,
      scrollProgress * 0.55,
      0.06
    );

    ribbonMat1.uniforms.uTime.value = t;
    ribbonMat2.uniforms.uTime.value = t + 2.4;

    if (groupRef.current) {
      const targetRotY = t * 0.14 + pointerRef.current.x * 0.36;
      const targetRotX =
        Math.sin(t * 0.24) * 0.08 - pointerRef.current.y * 0.22 + scrollProgress * 0.32;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 2.5);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 2.5);
      const targetScale = 1 - Math.min(scrollProgress * 0.2, 0.2);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollProgress * 0.65,
        dt * 3
      );
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.08;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.055;
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.015 + pointerRef.current.x * 0.05;
      starsRef.current.rotation.x = pointerRef.current.y * 0.04;
    }
  });

  return (
    <>
      <points ref={starsRef} geometry={starsGeo} material={starsMat} />
      <group ref={groupRef}>
        <points geometry={sphereGeo} material={sphereMat} />
        <mesh
          geometry={ribbonGeo1}
          material={ribbonMat1}
          position={[0.1, -0.35, -0.9]}
          rotation={[0.42, 0.18, -0.36]}
        />
        <mesh
          geometry={ribbonGeo2}
          material={ribbonMat2}
          position={[-0.25, 0.45, -1.25]}
          rotation={[-0.48, -0.22, 0.44]}
        />
        <mesh
          ref={ring1Ref}
          geometry={ringGeo1}
          material={ringMat1}
          rotation={[Math.PI * 0.41, 0.25, 0]}
        />
        <mesh
          ref={ring2Ref}
          geometry={ringGeo2}
          material={ringMat2}
          rotation={[-Math.PI * 0.36, -0.32, 0.5]}
        />
      </group>
    </>
  );
}

export function EmeraldParticleSphereCanvas({
  className = "",
  palette = "emerald",
}: {
  className?: string;
  palette?: "emerald" | "sky";
}) {
  const isSky = palette === "sky";
  const [mode, setMode] = React.useState<"loading" | "webgl" | "fallback">("loading");
  const [isMobile, setIsMobile] = React.useState(false);
  const pointerRef = React.useRef({ x: 0, y: 0 });
  const scrollRef = React.useRef(0);

  React.useEffect(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    if (prefersReducedMotion() || !detectWebGLSupport()) {
      setMode("fallback");
      return;
    }
    setMode("webgl");

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const h = Math.max(window.innerHeight, 600);
      scrollRef.current = Math.min(Math.max(window.scrollY / h, 0), 1.2);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (mode !== "webgl") {
    return (
      <div className={`pointer-events-none ${className}`}>
        <EmeraldSphereFallback variant="hero" className="h-full w-full" />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className={`pointer-events-none ${className}`}>
          <EmeraldSphereFallback variant="hero" className="h-full w-full" />
        </div>
      }
    >
      <div className={`pointer-events-none ${className}`} aria-hidden="true">
        <Canvas
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0, isMobile ? 7.4 : 6.1], fov: 44, near: 0.1, far: 40 }}
          onCreated={({ gl }) => {
            const onLost = (e: Event) => {
              e.preventDefault();
              setMode("fallback");
            };
            gl.domElement.addEventListener("webglcontextlost", onLost, false);
          }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
        >
          <OrganicSphereGroup
            isMobile={isMobile}
            isSky={isSky}
            pointerRef={pointerRef}
            scrollRef={scrollRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default EmeraldParticleSphereCanvas;
