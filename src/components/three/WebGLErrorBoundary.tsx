"use client";

import * as React from "react";

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade to static glowing emerald sphere fallback
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Lightweight, zero-GPU cinematic emerald sphere fallback for reduced-motion,
 * SSR, low-power devices, or browsers without WebGL support.
 */
export function EmeraldSphereFallback({
  className = "",
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "cta";
}) {
  const sizeClass =
    variant === "cta"
      ? "h-[240px] w-[240px] sm:h-[300px] sm:w-[300px]"
      : "h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:h-[520px] lg:w-[520px]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center ${className}`}
    >
      <div className={`relative ${sizeClass}`}>
        <div className="animate-pulse-glow absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.30)_0%,rgba(24,24,27,0.18)_45%,transparent_72%)] blur-2xl" />
        <div className="animate-spin-slow absolute inset-[4%] rounded-full border border-[#FFFFFF]/20 border-dashed" />
        <div
          className="absolute inset-[-6%] rounded-full border border-[#FFFFFF]/18"
          style={{ transform: "rotateX(68deg) rotateZ(18deg)" }}
        />
        <div
          className="absolute inset-[10%] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 38% 32%, rgba(212,212,216,0.55) 0%, rgba(255,255,255,0.28) 28%, rgba(255,255,255,0.16) 52%, rgba(24,24,27,0.45) 74%, rgba(5,5,6,0.92) 100%)",
            boxShadow:
              "inset 0 0 56px rgba(255,255,255,0.35), 0 0 70px rgba(255,255,255,0.32)",
          }}
        />
        <svg
          viewBox="0 0 200 200"
          className="animate-spin-slow relative h-full w-full opacity-55"
        >
          <defs>
            <radialGradient id={`ghr-dot-fade-${variant}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D4D4D8" stopOpacity="0.95" />
              <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#18181B" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Array.from({ length: 7 }).map((_, i) => {
            const ry = 22 + i * 11;
            return (
              <ellipse
                key={i}
                cx="100"
                cy="100"
                rx="78"
                ry={ry}
                fill="none"
                stroke={`url(#ghr-dot-fade-${variant})`}
                strokeWidth="0.7"
                strokeDasharray="1.8 4.2"
                transform={`rotate(${i * 15} 100 100)`}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
