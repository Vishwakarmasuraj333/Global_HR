"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D perspective card with cursor-tracked tilt and emerald specular glow.
 */
export function TiltCard3D({
  children,
  className,
  intensity = 7,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  const [spot, setSpot] = React.useState({ x: 50, y: 50, active: false });
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px - 0.5);
    rawY.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "relative h-full overflow-hidden rounded-2xl transition-colors duration-300",
          className
        )}
      >
        {/* Dynamic theme-aware radial spotlight following pointer (Sky in Light, Emerald in Dark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: isDark
              ? `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(255, 255, 255, 0.14), rgba(212, 212, 216, 0.05) 42%, transparent 72%)`
              : `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(14, 165, 233, 0.18), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/**
 * Magnetic hover pull wrapper for primary CTA buttons & links.
 */
export function MagneticWrap({
  children,
  className,
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current || e.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Vertical cinematic emerald scan beam (inspired by reference video 13.4s).
 */
export function EmeraldScanBeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[360px] max-w-full overflow-hidden",
        className
      )}
    >
      <div className="animate-scan-beam absolute inset-x-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFFFFF] to-transparent opacity-70 shadow-[0_0_28px_8px_rgba(255,255,255,0.45)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18)_0%,rgba(24,24,27,0.08)_42%,transparent_72%)]" />
    </div>
  );
}
