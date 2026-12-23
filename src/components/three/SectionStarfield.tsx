"use client";

import * as React from "react";

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  color: string;
}

// Deterministic PRNG so SSR and client render identical star coordinates (zero hydration mismatch)
function seeded(n: number): number {
  const x = Math.sin(n * 91.3458 + 47.153) * 47453.5453;
  return x - Math.floor(x);
}

const STAR_SETS: Record<"subtle" | "rich" | "cta", StarSpec[]> = {
  subtle: buildStars(32, 100),
  rich: buildStars(46, 200),
  cta: buildStars(52, 300),
};

function buildStars(count: number, offset: number): StarSpec[] {
  const palette = ["#FFFFFF", "#E4E4E7", "#D4D4D8", "#A1A1AA"];
  return Array.from({ length: count }).map((_, i) => {
    const s = i + offset;
    const size = seeded(s + 1) > 0.74 ? 3.5 : seeded(s + 2) > 0.4 ? 2.5 : 1.75;
    return {
      id: i,
      left: `${(seeded(s + 3) * 98 + 1).toFixed(2)}%`,
      top: `${(seeded(s + 4) * 96 + 2).toFixed(2)}%`,
      size,
      delay: `${(seeded(s + 5) * 5.5).toFixed(2)}s`,
      duration: `${(2.8 + seeded(s + 6) * 4.0).toFixed(2)}s`,
      opacity: Number((0.42 + seeded(s + 7) * 0.52).toFixed(2)),
      color: palette[Math.floor(seeded(s + 8) * palette.length)],
    };
  });
}

const SKY_ORBS = [
  { left: "6%", top: "14%", size: 320, delay: "0s" },
  { left: "68%", top: "52%", size: 380, delay: "1.8s" },
  { left: "40%", top: "72%", size: 260, delay: "3.4s" },
];

const EMERALD_ORBS = [
  { left: "12%", top: "20%", size: 260, delay: "0.4s" },
  { left: "76%", top: "62%", size: 320, delay: "3.1s" },
];

export function SectionStarfield({
  density = "rich",
  showGrid = false,
  className = "",
}: {
  density?: "subtle" | "rich" | "cta";
  showGrid?: boolean;
  className?: string;
}) {
  const stars = STAR_SETS[density];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle architectural grid (sky-blue in Light Mode, emerald in Dark Mode) */}
      {showGrid && (
        <div
          className="absolute inset-0 opacity-[0.24] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "58px 58px",
            maskImage:
              "radial-gradient(ellipse 92% 84% at 50% 50%, black 48%, transparent 100%)",
          }}
        />
      )}

      {/* Drifting ambient sky-blue bokeh orbs (Light Mode — clearly alive) */}
      {SKY_ORBS.map((orb, idx) => (
        <span
          key={`skyorb-${idx}`}
          className={
            idx % 2 === 0
              ? "animate-auth-orb-a absolute block dark:hidden rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.34)_0%,rgba(56,189,248,0.16)_46%,transparent_72%)] blur-2xl"
              : "animate-auth-orb-b absolute block dark:hidden rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.28)_0%,rgba(56,189,248,0.12)_50%,transparent_72%)] blur-2xl"
          }
          style={{
            left: orb.left,
            top: orb.top,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Soft drifting ambient silver bokeh orbs (Dark Mode only) */}
      {EMERALD_ORBS.map((orb, idx) => (
        <span
          key={`emorb-${idx}`}
          className={
            idx === 0
              ? "animate-auth-orb-a absolute hidden dark:block rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(161,161,170,0.04)_50%,transparent_72%)] blur-3xl"
              : "animate-auth-orb-b absolute hidden dark:block rounded-full bg-[radial-gradient(circle,rgba(228,228,231,0.09)_0%,rgba(113,113,122,0.03)_50%,transparent_72%)] blur-3xl"
          }
          style={{
            left: orb.left,
            top: orb.top,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Dark Mode: Twinkling Emerald / Mint Stars */}
      {stars.map((star) => (
        <span
          key={`em-${star.id}`}
          className="animate-star-twinkle absolute rounded-full hidden dark:block"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size + 0.5}px`,
            height: `${star.size + 0.5}px`,
            backgroundColor: star.color,
            boxShadow:
              star.size >= 2.5
                ? `0 0 10px ${star.color}, 0 0 18px rgba(255,255,255,0.35)`
                : `0 0 6px ${star.color}`,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Light Mode: Delicate Drifting & Twinkling Sky-Blue Stars (crisp, never obscures headings) */}
      {stars.map((star) => {
        const isBright = star.size >= 2.5;
        const isDrifter = star.id % 3 === 0;
        const sizePx = isBright ? star.size + 0.75 : star.size + 0.25;
        return (
          <span
            key={`sky-${star.id}`}
            className={`${isDrifter ? "animate-star-drift" : "animate-star-twinkle"} absolute rounded-full block dark:hidden`}
            style={{
              left: star.left,
              top: star.top,
              width: `${sizePx}px`,
              height: `${sizePx}px`,
              backgroundColor: isBright ? "#0284C7" : "#38BDF8",
              boxShadow: isBright
                ? "0 0 8px rgba(2,132,199,0.55), 0 0 14px rgba(56,189,248,0.45)"
                : "0 0 6px rgba(14,165,233,0.45)",
              opacity: Number(Math.min(0.78, star.opacity * 0.85).toFixed(2)),
              animationDelay: star.delay,
              animationDuration: isDrifter ? `${6.5 + (star.id % 5)}s` : star.duration,
            }}
          />
        );
      })}

      {/* Four crisp diagonal shooting-star comets */}
      <span
        className="animate-shooting-star absolute top-[14%] left-[-12%] h-[2.5px] w-40 sm:w-48 rounded-full bg-gradient-to-r from-transparent via-[#0284C7] to-[#38BDF8] opacity-0 dark:via-[#D4D4D8] dark:to-transparent dark:h-[1.5px]"
        style={{ animationDelay: "0.4s", animationDuration: "6.4s" }}
      />
      <span
        className="animate-shooting-star absolute top-[44%] left-[-14%] h-[2px] w-36 sm:w-44 rounded-full bg-gradient-to-r from-transparent via-[#0EA5E9] to-[#7DD3FC] opacity-0 dark:via-[#FFFFFF] dark:to-transparent dark:h-[1.25px]"
        style={{ animationDelay: "2.6s", animationDuration: "7.4s" }}
      />
      <span
        className="animate-shooting-star absolute top-[70%] left-[-10%] h-[2px] w-32 sm:w-40 rounded-full bg-gradient-to-r from-transparent via-[#0284C7] to-transparent opacity-0 dark:via-[#FFFFFF] dark:h-[1px]"
        style={{ animationDelay: "4.8s", animationDuration: "8.2s" }}
      />
      <span
        className="animate-shooting-star absolute top-[88%] left-[-14%] h-[1.5px] w-28 sm:w-36 rounded-full bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-0 dark:via-[#D4D4D8] dark:h-[1px]"
        style={{ animationDelay: "1.6s", animationDuration: "9.0s" }}
      />
    </div>
  );
}
