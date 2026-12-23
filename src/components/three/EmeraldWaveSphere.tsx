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
   GLSL Shader — Luminous Dotted Wave Sphere (directly matching Image 2)
   -------------------------------------------------------------------------- */
const WAVE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vCrest;
  varying float vRim;

  void main() {
    vec3 dir = normalize(position);
    float r = length(position);
    float t = uTime * 0.72;

    float ripple =
      sin(dir.x * 6.0 + dir.y * 4.8 + t * 1.4) * 0.065 +
      cos(dir.z * 7.2 - dir.x * 4.2 - t * 1.15) * 0.055 +
      sin(dir.y * 10.5 + t * 1.8) * 0.028;

    vec3 displaced = dir * (r + ripple);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    vec3 nView = normalize(normalMatrix * dir);
    vRim = pow(1.0 - max(0.0, abs(nView.z)), 1.35);
    vCrest = smoothstep(-0.08, 0.12, ripple);

    float size = (1.55 + vCrest * 1.65 + vRim * 1.35) * (150.0 / max(1.0, -mvPosition.z)) * uPixelRatio * 0.042;
    gl_PointSize = clamp(size, 2.0, 9.5);
  }
`;

const WAVE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uIsSky;
  varying float vCrest;
  varying float vRim;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = smoothstep(0.5, 0.04, d);
    float hot = smoothstep(0.22, 0.0, d);
    float brightness = clamp(vCrest * 0.78 + vRim * 0.98 + 0.15, 0.0, 1.4);

    vec3 col;
    float alpha;
    if (uIsSky > 0.5) {
      vec3 deepOcean = vec3(0.027, 0.349, 0.522);   // #075985
      vec3 skyBlue   = vec3(0.008, 0.518, 0.780);   // #0284C7
      vec3 brightSky = vec3(0.220, 0.741, 0.973);   // #38BDF8
      col = mix(deepOcean, skyBlue, smoothstep(0.18, 0.70, brightness));
      col = mix(col, brightSky, smoothstep(0.74, 1.18, brightness) * 0.85 + hot * 0.30);
      alpha = glow * (0.64 + brightness * 0.42);
    } else {
      vec3 charcoal = vec3(0.42, 0.44, 0.48);     // soft silver-slate base
      vec3 silver   = vec3(0.82, 0.84, 0.88);     // crisp platinum mid
      vec3 whiteHot = vec3(1.00, 1.00, 1.00);     // pure incandescent white crest
      col = mix(charcoal, silver, smoothstep(0.18, 0.72, brightness));
      col = mix(col, whiteHot, smoothstep(0.75, 1.18, brightness) * 0.92 + hot * 0.35);
      alpha = glow * (0.58 + brightness * 0.46);
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function WaveSphereMesh({ isMobile, isSky }: { isMobile: boolean; isSky: boolean }) {
  const ref = React.useRef<THREE.Points>(null);
  const { gl } = useThree();

  const { geometry, material } = React.useMemo(() => {
    // Fibonacci distribution eliminates polar pinch artifact seen in lat/lon grid!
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
    if (ref.current) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.16;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.15;
    }
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}

export function EmeraldWaveSphereCanvas({
  className = "",
  palette = "emerald",
}: {
  className?: string;
  palette?: "emerald" | "sky";
}) {
  const isSky = palette === "sky";
  const [mode, setMode] = React.useState<"loading" | "webgl" | "fallback">("loading");
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    if (prefersReducedMotion() || !detectWebGLSupport()) {
      setMode("fallback");
      return;
    }
    setMode("webgl");
  }, []);

  if (mode !== "webgl") {
    return <EmeraldSphereFallback variant="cta" className={className} />;
  }

  return (
    <WebGLErrorBoundary fallback={<EmeraldSphereFallback variant="cta" className={className} />}>
      <div className={`pointer-events-none ${className}`} aria-hidden="true">
        <Canvas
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
          <WaveSphereMesh isMobile={isMobile} isSky={isSky} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default EmeraldWaveSphereCanvas;
