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
   GLSL Shaders — Cinematic Global HR Particle Globe (Blue / White / Gold)
   Inspired by the reference 3D particle sphere: deep cobalt-cyan hemisphere,
   crisp silver-white crests, restrained luminous gold opposing hemisphere,
   flowing organic lateral plumes, Fresnel rim light, and pointer attraction.
   -------------------------------------------------------------------------- */
const SPHERE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uMorph;
  uniform float uIntro;

  attribute float aSeed;
  attribute float aLayer;
  attribute float aSize;

  varying float vIntensity;
  varying float vRim;
  varying float vLayer;
  varying float vGoldMix;
  varying float vDepth;

  float fbmWave(vec3 p, float t) {
    float n = 0.0;
    n += sin(p.x * 2.35 + t * 0.68) * cos(p.y * 2.05 - t * 0.54) * 0.42;
    n += sin(p.z * 3.05 - t * 0.62) * cos(p.x * 2.65 + t * 0.42) * 0.28;
    n += sin((p.x + p.y + p.z) * 4.1 + t * 1.08) * 0.14;
    n += cos((p.x - p.z) * 5.4 - t * 0.86) * 0.09;
    return n;
  }

  void main() {
    vec3 dir = normalize(position);
    float baseR = length(position);
    float t = uTime * 0.54;

    float wave = fbmWave(dir * 1.55, t + aSeed * 1.25);

    // Expressive organic lateral plumes flowing off the sphere (matching Image 1)
    float lateralBand = pow(abs(dir.x), 2.5) * (1.0 - abs(dir.y) * 0.92);
    float tendril = max(0.0, lateralBand) * (0.36 + 0.32 * sin(t * 1.2 + aSeed * 8.5 + dir.y * 4.6));
    float leftPlume = smoothstep(-0.15, -0.95, dir.x) * (1.0 - abs(dir.y) * 0.72) * (0.28 + 0.26 * cos(t * 0.95 + dir.y * 5.2 + aSeed * 6.0));
    float rightBurst = smoothstep(0.32, 0.96, dir.x) * (1.0 - abs(dir.y) * 0.85) * (0.20 + 0.18 * sin(t * 1.35 + dir.z * 4.4 + aSeed * 7.2));

    // Smooth pointer-responsive magnetic attraction
    vec3 pointerDir = normalize(vec3(uPointer.x * 1.15, uPointer.y * 1.15, 1.0));
    float pointerPull = pow(max(0.0, dot(dir, pointerDir)), 3.2) * 0.26;

    // Cinematic entrance dispersion -> reformation
    float scatter = (1.0 - uIntro) * (1.25 + aSeed * 2.1);

    float disp = 0.0;
    if (aLayer < 0.5) {
      // Dense core continent-like particle shell with billowing plumes
      disp = wave * 0.22 + tendril * 0.52 + leftPlume * 0.72 + rightBurst * 0.36 + pointerPull;
    } else if (aLayer < 1.5) {
      // Outer orbital latitude/longitude matrix
      disp = wave * 0.15 + sin(dir.y * 9.5 - t * 1.8) * 0.06 + cos(dir.x * 7.5 + t * 1.4) * 0.04;
    } else {
      // Floating atmospheric dust embers
      disp = wave * 0.44 + sin(t * 0.6 + aSeed * 12.0) * 0.26;
    }

    vec3 swirlOffset = vec3(
      sin(aSeed * 6.283 + t * 0.4),
      cos(aSeed * 5.14 + t * 0.35),
      sin(aSeed * 3.71 - t * 0.3)
    ) * scatter * 0.45;

    vec3 transformed = dir * (baseR + disp + uMorph * 0.30 * sin(aSeed * 6.283) + scatter * 0.55) + swirlOffset;

    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vec3 normalView = normalize(normalMatrix * dir);
    float rim = 1.0 - max(0.0, abs(normalView.z));
    vRim = pow(rim, 1.45);

    // Subtle organic split between luminous blue-white (left) and restrained gold (right)
    float hemisphereWave = dir.x * 0.95 + sin(dir.y * 3.4 + t * 0.32) * 0.24 + cos(dir.z * 2.8 - t * 0.25) * 0.18;
    vGoldMix = smoothstep(0.08, 0.72, hemisphereWave + (aSeed - 0.5) * 0.35);

    float crest = smoothstep(-0.24, 0.50, wave + tendril * 0.7 + leftPlume * 0.5 + pointerPull);
    vIntensity = clamp(crest * 0.74 + vRim * 1.02 + 0.24, 0.0, 1.55);
    vLayer = aLayer;
    vDepth = clamp((-mvPosition.z - 2.0) / 8.5, 0.0, 1.0);

    float distAtten = 290.0 / max(1.0, -mvPosition.z);
    float ptSize = aSize * distAtten * uPixelRatio * 0.024;
    gl_PointSize = clamp(ptSize * (0.9 + crest * 0.68 + vRim * 0.32), 1.6, 9.2);
  }
`;

const SPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uIsSky;
  uniform float uIntro;
  varying float vIntensity;
  varying float vRim;
  varying float vLayer;
  varying float vGoldMix;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.03, d);
    float sparkle = smoothstep(0.20, 0.0, d);

    vec3 col;
    float alpha = core * (0.35 + 0.65 * uIntro);

    if (uIsSky > 0.5) {
      // Light theme: Crisp enterprise ocean-blue, sky-blue, silver & delicate champagne gold
      vec3 deepBlue   = vec3(0.047, 0.137, 0.251);  // #0C2340
      vec3 brandBlue  = vec3(0.008, 0.518, 0.780);  // #0284C7
      vec3 brightSky  = vec3(0.220, 0.741, 0.973);  // #38BDF8
      vec3 subtleGold = vec3(0.831, 0.631, 0.290);  // #D4A14A

      vec3 blueCol = mix(deepBlue, brandBlue, smoothstep(0.16, 0.68, vIntensity));
      blueCol = mix(blueCol, brightSky, smoothstep(0.74, 1.24, vIntensity) * 0.78 + sparkle * 0.22);

      col = mix(blueCol, subtleGold, vGoldMix * 0.52);

      if (vLayer < 0.5) {
        alpha *= (0.48 + vIntensity * 0.34);
      } else if (vLayer < 1.5) {
        alpha *= (0.28 + vRim * 0.42);
      } else {
        alpha *= (0.34 + vIntensity * 0.28);
      }
    } else {
      // Dark theme: Cinematic midnight blue -> sky cyan -> incandescent white + restrained gold hemisphere
      vec3 navyCore   = vec3(0.055, 0.275, 0.560);  // rich royal blue base
      vec3 cyanBlue   = vec3(0.110, 0.620, 0.960);  // electric sky blue
      vec3 iceWhite   = vec3(0.920, 0.970, 1.000);  // crisp silver-white crest

      vec3 amberDeep  = vec3(0.680, 0.420, 0.110);  // warm bronze-gold shadow
      vec3 warmGold   = vec3(0.960, 0.725, 0.260);  // luminous champagne gold
      vec3 goldPeak   = vec3(1.000, 0.915, 0.680);  // sunlit gold sparkle

      vec3 coolCol = mix(navyCore, cyanBlue, smoothstep(0.18, 0.72, vIntensity));
      coolCol = mix(coolCol, iceWhite, smoothstep(0.78, 1.32, vIntensity) * 0.85 + sparkle * 0.38);

      vec3 warmCol = mix(amberDeep, warmGold, smoothstep(0.20, 0.76, vIntensity));
      warmCol = mix(warmCol, goldPeak, smoothstep(0.80, 1.32, vIntensity) * 0.85 + sparkle * 0.35);

      col = mix(coolCol, warmCol, vGoldMix);

      float depthFade = mix(1.0, 0.52, vDepth * 0.65);
      if (vLayer < 0.5) {
        alpha *= (0.56 + vIntensity * 0.44) * depthFade;
      } else if (vLayer < 1.5) {
        alpha *= (0.30 + vRim * 0.58) * depthFade;
      } else {
        alpha *= (0.34 + vIntensity * 0.34) * depthFade;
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
    float w1 = sin(p.x * 1.25 + uTime * 0.52 + p.z * 0.78) * 0.36;
    float w2 = cos(p.y * 1.75 - uTime * 0.44 + p.x * 0.58) * 0.22;
    p.y += w1;
    p.z += w2;
    vWave = clamp((w1 + w2) * 0.82 + 0.54, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uIsSky;
  uniform float uWarm;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float edgeFade = sin(vUv.x * 3.14159265) * sin(vUv.y * 3.14159265);
    float gridY = abs(sin(vUv.y * 88.0));
    float strands = smoothstep(0.74, 0.99, gridY);
    float shimmer = 0.60 + 0.40 * vWave;

    vec3 c1 = uIsSky > 0.5
      ? vec3(0.047, 0.137, 0.251)
      : (uWarm > 0.5 ? vec3(0.55, 0.34, 0.08) : vec3(0.04, 0.26, 0.54));
    vec3 c2 = uIsSky > 0.5
      ? vec3(0.008, 0.518, 0.780)
      : (uWarm > 0.5 ? vec3(0.95, 0.72, 0.26) : vec3(0.08, 0.64, 0.96));
    vec3 c3 = uIsSky > 0.5
      ? vec3(0.220, 0.741, 0.973)
      : (uWarm > 0.5 ? vec3(1.00, 0.90, 0.66) : vec3(0.86, 0.95, 1.00));

    vec3 col = mix(c1, c2, vWave);
    col = mix(col, c3, strands * 0.74);

    float alpha = edgeFade * (0.14 + strands * 0.66) * shimmer * uOpacity;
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
  const introRef = React.useRef(0);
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
    const coreCount = isMobile ? 3600 : 10800;
    const shellCount = isMobile ? 1400 : 3800;
    const emberCount = isMobile ? 280 : 720;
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

    // Core Fibonacci sphere with subtle organic clumping for continent-like luminous clusters
    for (let i = 0; i < coreCount; i++, idx++) {
      const y = 1 - (i / (coreCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const clusterJitter = Math.sin(y * 7.5 + pseudoRand(i) * 4.0) * 0.22;
      const theta = goldenAngle * i + clusterJitter;
      const r = 1.98 + (pseudoRand(i + 17) - 0.5) * 0.22;
      positions[idx * 3] = Math.cos(theta) * radiusAtY * r;
      positions[idx * 3 + 1] = y * r;
      positions[idx * 3 + 2] = Math.sin(theta) * radiusAtY * r;
      seeds[idx] = pseudoRand(i + 99);
      layers[idx] = 0.0;
      sizes[idx] = 0.88 + pseudoRand(i + 31) * 1.55;
    }

    // Precision outer latitude/longitude shell
    const latSteps = isMobile ? 34 : 54;
    const lonSteps = isMobile ? 42 : 68;
    let shellPlaced = 0;
    for (let lat = 0; lat < latSteps && shellPlaced < shellCount; lat++) {
      const phi = ((lat + 0.5) / latSteps) * Math.PI;
      for (let lon = 0; lon < lonSteps && shellPlaced < shellCount; lon++) {
        const theta = (lon / lonSteps) * Math.PI * 2;
        const r = 2.58;
        positions[idx * 3] = Math.sin(phi) * Math.cos(theta) * r;
        positions[idx * 3 + 1] = Math.cos(phi) * r;
        positions[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
        seeds[idx] = pseudoRand(idx + 201);
        layers[idx] = 1.0;
        sizes[idx] = 0.68 + pseudoRand(idx + 41) * 0.72;
        idx++;
        shellPlaced++;
      }
    }

    // Atmospheric drifting dust & embers
    for (let i = 0; i < emberCount && idx < total; i++, idx++) {
      const theta = pseudoRand(idx * 1.3) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRand(idx * 2.1) - 1);
      const r = 2.25 + pseudoRand(idx * 3.7) * 1.8;
      positions[idx * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[idx * 3 + 1] = Math.cos(phi) * r;
      positions[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
      seeds[idx] = pseudoRand(idx + 55);
      layers[idx] = 2.0;
      sizes[idx] = 0.95 + pseudoRand(idx + 77) * 1.8;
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
        uIntro: { value: 0 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rGeo1 = new THREE.PlaneGeometry(9.4, 2.5, 72, 24);
    const rMat1 = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: isSky ? 0.42 : 0.56 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
        uWarm: { value: 0.0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rGeo2 = new THREE.PlaneGeometry(8.2, 2.0, 64, 20);
    const rMat2 = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 1.8 },
        uOpacity: { value: isSky ? 0.28 : 0.42 },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
        uWarm: { value: 1.0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const starCount = isMobile ? 280 : 680;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (pseudoRand(i * 3.1 + 11) - 0.5) * 19;
      starPos[i * 3 + 1] = (pseudoRand(i * 5.7 + 23) - 0.5) * 13;
      starPos[i * 3 + 2] = -2 - pseudoRand(i * 7.3 + 47) * 10;
    }
    const stGeo = new THREE.BufferGeometry();
    stGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stMat = new THREE.PointsMaterial({
      color: new THREE.Color(isSky ? "#0284C7" : "#BAE6FD"),
      size: isSky ? 0.064 : 0.044,
      transparent: true,
      opacity: isSky ? 0.42 : 0.55,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const rg1 = new THREE.TorusGeometry(2.92, 0.011, 10, 140);
    const rm1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isSky ? "#0284C7" : "#38BDF8"),
      transparent: true,
      opacity: isSky ? 0.36 : 0.36,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });

    const rg2 = new THREE.TorusGeometry(3.32, 0.008, 10, 140);
    const rm2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isSky ? "#D4A14A" : "#F5B942"),
      transparent: true,
      opacity: isSky ? 0.32 : 0.28,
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

    // Smooth cinematic dispersion -> reformation entrance over ~1.4s
    introRef.current = THREE.MathUtils.lerp(introRef.current, 1.0, dt * 2.1);
    sphereMat.uniforms.uIntro.value = introRef.current;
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
      const targetRotY = t * 0.12 + pointerRef.current.x * 0.34;
      const targetRotX =
        Math.sin(t * 0.22) * 0.07 - pointerRef.current.y * 0.2 + scrollProgress * 0.28;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 2.4);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 2.4);
      const targetScale = 1 - Math.min(scrollProgress * 0.18, 0.18);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollProgress * 0.55,
        dt * 3
      );
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.07;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.05;
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.014 + pointerRef.current.x * 0.04;
      starsRef.current.rotation.x = pointerRef.current.y * 0.03;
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
          position={[-0.35, -0.35, -0.95]}
          rotation={[0.42, 0.18, -0.36]}
        />
        <mesh
          geometry={ribbonGeo2}
          material={ribbonMat2}
          position={[0.45, 0.42, -1.35]}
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
  palette?: "emerald" | "sky" | "dark";
}) {
  const isSky = palette === "sky";
  const [mode, setMode] = React.useState<"loading" | "webgl" | "fallback">("loading");
  const [isMobile, setIsMobile] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const wrapRef = React.useRef<HTMLDivElement>(null);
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
      if (e.pointerType === "touch") return;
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

  // Pause WebGL render loop completely when scrolled out of viewport
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [mode]);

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
      <div ref={wrapRef} className={`pointer-events-none ${className}`} aria-hidden="true">
        <Canvas
          frameloop={inView ? "always" : "demand"}
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0, isMobile ? 8.2 : 7.1], fov: 44, near: 0.1, far: 40 }}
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
