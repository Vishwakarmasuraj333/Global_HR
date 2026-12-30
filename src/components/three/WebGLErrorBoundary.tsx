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
    // Gracefully degrade to static glowing blue-gold sphere fallback
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Lightweight, zero-GPU cinematic blue-white-gold sphere fallback for reduced-motion,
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
        {/* Dual blue + restrained gold ambient halo */}
        <div className="animate-pulse-glow absolute inset-[-18%] rounded-full bg-[radial-gradient(circle_at_36%_50%,rgba(56,189,248,0.28)_0%,rgba(2,132,199,0.12)_42%,transparent_72%)] blur-2xl" />
        <div className="animate-pulse-glow absolute inset-[-14%] rounded-full bg-[radial-gradient(circle_at_70%_50%,rgba(245,185,66,0.18)_0%,transparent_55%)] blur-2xl" />
        <div className="animate-spin-slow absolute inset-[4%] rounded-full border border-[#38BDF8]/25 border-dashed" />
        <div
          className="absolute inset-[-6%] rounded-full border border-[#F5B942]/22"
          style={{ transform: "rotateX(68deg) rotateZ(18deg)" }}
        />
        <div
          className="absolute inset-[10%] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 42%, rgba(56,189,248,0.52) 0%, rgba(2,132,199,0.28) 32%, rgba(12,35,64,0.42) 58%, rgba(245,185,66,0.22) 78%, rgba(5,5,6,0.88) 100%)",
            boxShadow:
              "inset 0 0 56px rgba(56,189,248,0.32), 0 0 70px rgba(2,132,199,0.28)",
          }}
        />
        <svg
          viewBox="0 0 200 200"
          className="animate-spin-slow relative h-full w-full opacity-60"
        >
          <defs>
            <linearGradient id={`ghr-dot-fade-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="52%" stopColor="#E0F2FE" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F5B942" stopOpacity="0.85" />
            </linearGradient>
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
