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
   GLSL Shader — Global HR Luminous Dotted Wave Sphere (Blue / White / Gold)
   Layered sinusoidal wave crests, Fibonacci distribution (no polar pinch),
   and pointer-reactive wave distortion.
   -------------------------------------------------------------------------- */
const WAVE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  varying float vCrest;
  varying float vRim;
  varying float vGoldMix;

  void main() {
    vec3 dir = normalize(position);
    float r = length(position);
    float t = uTime * 0.68;

    vec3 pDir = normalize(vec3(uPointer.x, uPointer.y, 1.0));
    float pInfluence = pow(max(0.0, dot(dir, pDir)), 3.0) * 0.14;

    float ripple =
      sin(dir.x * 5.8 + dir.y * 4.6 + t * 1.35) * 0.068 +
      cos(dir.z * 7.0 - dir.x * 4.0 - t * 1.12) * 0.056 +
      sin(dir.y * 10.2 + t * 1.75) * 0.030 +
      pInfluence;

    vec3 displaced = dir * (r + ripple);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vec3 nView = normalize(normalMatrix * dir);
    vRim = pow(1.0 - max(0.0, abs(nView.z)), 1.35);
    vCrest = smoothstep(-0.08, 0.14, ripple);
    vGoldMix = smoothstep(0.16, 0.78, dir.x + sin(dir.y * 3.0 + t * 0.4) * 0.25);

    float size = (1.45 + vCrest * 1.55 + vRim * 1.25) * (150.0 / max(1.0, -mvPosition.z)) * uPixelRatio * 0.04;
    gl_PointSize = clamp(size, 1.8, 9.0);
  }
`;

const WAVE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uIsSky;
  varying float vCrest;
  varying float vRim;
  varying float vGoldMix;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = smoothstep(0.5, 0.04, d);
    float hot = smoothstep(0.22, 0.0, d);
    float brightness = clamp(vCrest * 0.78 + vRim * 0.98 + 0.16, 0.0, 1.45);

    vec3 col;
    float alpha;
    if (uIsSky > 0.5) {
      vec3 deepOcean = vec3(0.047, 0.137, 0.251);  // #0C2340
      vec3 skyBlue   = vec3(0.008, 0.518, 0.780);  // #0284C7
      vec3 brightSky = vec3(0.220, 0.741, 0.973);  // #38BDF8
      vec3 goldHint  = vec3(0.831, 0.631, 0.290);  // #D4A14A

      col = mix(deepOcean, skyBlue, smoothstep(0.18, 0.70, brightness));
      col = mix(col, brightSky, smoothstep(0.74, 1.18, brightness) * 0.80 + hot * 0.26);
      col = mix(col, goldHint, vGoldMix * 0.42);
      alpha = glow * (0.48 + brightness * 0.38);
    } else {
      vec3 cobalt    = vec3(0.060, 0.320, 0.620);
      vec3 skyCyan   = vec3(0.150, 0.680, 0.970);
      vec3 whiteHot  = vec3(0.950, 0.980, 1.000);
      vec3 warmGold  = vec3(0.960, 0.725, 0.260);

      vec3 coolCol = mix(cobalt, skyCyan, smoothstep(0.18, 0.72, brightness));
      coolCol = mix(coolCol, whiteHot, smoothstep(0.75, 1.22, brightness) * 0.88 + hot * 0.34);
      vec3 goldCol = mix(vec3(0.68, 0.46, 0.14), warmGold, smoothstep(0.2, 0.85, brightness));

      col = mix(coolCol, goldCol, vGoldMix * 0.68);
      alpha = glow * (0.50 + brightness * 0.44);
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function WaveSphereMesh({
  isMobile,
  isSky,
  pointerRef,
}: {
  isMobile: boolean;
  isSky: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = React.useRef<THREE.Points>(null);
  const targetPointer = React.useRef(new THREE.Vector2(0, 0));
  const { gl } = useThree();

  const { geometry, material } = React.useMemo(() => {
    const total = isMobile ? 2200 : 4800;
    const positions = new Float32Array(total * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 1.9;
      positions[i * 3] = Math.cos(theta) * rAtY * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * rAtY * r;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uIsSky: { value: isSky ? 1.0 : 0.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: isSky ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat };
  }, [isMobile, isSky, gl]);

  React.useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    targetPointer.current.set(pointerRef.current.x, pointerRef.current.y);
    material.uniforms.uPointer.value.lerp(targetPointer.current, 0.06);
    if (ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.14;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.14;
    }
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}

export function EmeraldWaveSphereCanvas({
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

  React.useEffect(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    if (prefersReducedMotion() || !detectWebGLSupport()) {
      setMode("fallback");
      return;
    }
    setMode("webgl");

    if (mobile) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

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
    return <EmeraldSphereFallback variant="cta" className={className} />;
  }

  return (
    <WebGLErrorBoundary fallback={<EmeraldSphereFallback variant="cta" className={className} />}>
      <div ref={wrapRef} className={`pointer-events-none ${className}`} aria-hidden="true">
        <Canvas
          frameloop={inView ? "always" : "demand"}
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0, 6.0], fov: 44 }}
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
          }}
        >
          <WaveSphereMesh isMobile={isMobile} isSky={isSky} pointerRef={pointerRef} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default EmeraldWaveSphereCanvas;
