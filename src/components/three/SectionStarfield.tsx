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
  isGold: boolean;
}

// Deterministic PRNG so SSR and client render identical star coordinates (zero hydration mismatch)
function seeded(n: number): number {
  const x = Math.sin(n * 91.3458 + 47.153) * 47453.5453;
  return x - Math.floor(x);
}

const STAR_SETS: Record<"subtle" | "rich" | "cta", StarSpec[]> = {
  subtle: buildStars(28, 100),
  rich: buildStars(44, 200),
  cta: buildStars(50, 300),
};

function buildStars(count: number, offset: number): StarSpec[] {
  const blueSilverPalette = ["#FFFFFF", "#E0F2FE", "#7DD3FC", "#38BDF8"];
  return Array.from({ length: count }).map((_, i) => {
    const s = i + offset;
    const isGold = seeded(s + 13) > 0.86; // restrained ~14% warm gold accent motes
    const size = seeded(s + 1) > 0.78 ? 4.0 : seeded(s + 2) > 0.42 ? 2.6 : 1.75;
    return {
      id: i,
      left: `${(seeded(s + 3) * 98 + 1).toFixed(2)}%`,
      top: `${(seeded(s + 4) * 96 + 2).toFixed(2)}%`,
      size,
      delay: `${(seeded(s + 5) * 5.5).toFixed(2)}s`,
      duration: `${(3.0 + seeded(s + 6) * 4.2).toFixed(2)}s`,
      opacity: Number((0.40 + seeded(s + 7) * 0.52).toFixed(2)),
      color: isGold
        ? "#F5B942"
        : blueSilverPalette[Math.floor(seeded(s + 8) * blueSilverPalette.length)],
      isGold,
    };
  });
}

const SKY_ORBS = [
  { left: "6%", top: "14%", size: 320, delay: "0s" },
  { left: "68%", top: "52%", size: 380, delay: "1.8s" },
  { left: "40%", top: "72%", size: 260, delay: "3.4s" },
];

const DARK_ORBS = [
  { left: "8%", top: "18%", size: 320, delay: "0.4s", gold: false },
  { left: "72%", top: "58%", size: 340, delay: "3.1s", gold: true },
  { left: "42%", top: "10%", size: 240, delay: "1.6s", gold: false },
];

export function SectionStarfield({
  density = "rich",
  showGrid = false,
  variant = "default",
  className = "",
}: {
  density?: "subtle" | "rich" | "cta";
  showGrid?: boolean;
  variant?: "default" | "horizon" | "orbital";
  className?: string;
}) {
  const stars = STAR_SETS[density];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle architectural perspective grid */}
      {showGrid && (
        <div
          className="absolute inset-0 opacity-[0.22] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: variant === "orbital" ? "72px 72px" : "58px 58px",
            maskImage:
              "radial-gradient(ellipse 92% 84% at 50% 50%, black 45%, transparent 100%)",
          }}
        />
      )}

      {/* Horizon reflective glow inspired by atmospheric bokeh reference */}
      {variant === "horizon" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#38BDF8]/12 via-[#0284C7]/6 to-transparent dark:from-[#0284C7]/18 dark:via-[#0C2340]/12 dark:to-transparent" />
      )}

      {/* Drifting ambient sky-blue bokeh orbs (Light Mode) */}
      {SKY_ORBS.map((orb, idx) => (
        <span
          key={`skyorb-${idx}`}
          className={
            idx % 2 === 0
              ? "animate-auth-orb-a absolute block dark:hidden rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.28)_0%,rgba(56,189,248,0.12)_48%,transparent_72%)] blur-2xl"
              : "animate-auth-orb-b absolute block dark:hidden rounded-full bg-[radial-gradient(circle,rgba(2,132,199,0.22)_0%,rgba(245,185,66,0.06)_52%,transparent_72%)] blur-2xl"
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

      {/* Dark Mode: Blue + subtle Gold atmospheric bokeh orbs */}
      {DARK_ORBS.map((orb, idx) => (
        <span
          key={`dkorb-${idx}`}
          className={
            idx % 2 === 0
              ? "animate-auth-orb-a absolute hidden dark:block rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.14)_0%,rgba(2,132,199,0.05)_50%,transparent_72%)] blur-3xl"
              : orb.gold
                ? "animate-auth-orb-b absolute hidden dark:block rounded-full bg-[radial-gradient(circle,rgba(245,185,66,0.09)_0%,rgba(212,161,74,0.03)_50%,transparent_72%)] blur-3xl"
                : "animate-auth-orb-b absolute hidden dark:block rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.11)_0%,rgba(12,35,64,0.06)_50%,transparent_72%)] blur-3xl"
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

      {/* Dark Mode: Luminous Blue, White & Gold Bokeh Light Points */}
      {stars.map((star) => (
        <span
          key={`dk-${star.id}`}
          className={`${star.id % 3 === 0 ? "animate-star-drift" : "animate-star-twinkle"} absolute rounded-full hidden dark:block`}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size + 0.5}px`,
            height: `${star.size + 0.5}px`,
            backgroundColor: star.color,
            boxShadow: star.isGold
              ? "0 0 10px rgba(245,185,66,0.75), 0 0 18px rgba(245,185,66,0.32)"
              : star.size >= 2.5
                ? `0 0 10px ${star.color}, 0 0 20px rgba(56,189,248,0.45)`
                : `0 0 6px ${star.color}`,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Light Mode: Delicate Drifting & Twinkling Sky-Blue + Gold Sparkles */}
      {stars.map((star) => {
        const isBright = star.size >= 2.5;
        const isDrifter = star.id % 3 === 0;
        const sizePx = isBright ? star.size + 0.6 : star.size + 0.2;
        return (
          <span
            key={`sky-${star.id}`}
            className={`${isDrifter ? "animate-star-drift" : "animate-star-twinkle"} absolute rounded-full block dark:hidden`}
            style={{
              left: star.left,
              top: star.top,
              width: `${sizePx}px`,
              height: `${sizePx}px`,
              backgroundColor: star.isGold ? "#D4A14A" : isBright ? "#0284C7" : "#38BDF8",
              boxShadow: star.isGold
                ? "0 0 8px rgba(212,161,74,0.45)"
                : isBright
                  ? "0 0 8px rgba(2,132,199,0.5), 0 0 14px rgba(56,189,248,0.38)"
                  : "0 0 6px rgba(14,165,233,0.4)",
              opacity: Number(Math.min(0.75, star.opacity * 0.82).toFixed(2)),
              animationDelay: star.delay,
              animationDuration: isDrifter ? `${6.5 + (star.id % 5)}s` : star.duration,
            }}
          />
        );
      })}

      {/* Crisp diagonal blue-white-gold shooting-star comets */}
      <span
        className="animate-shooting-star absolute top-[14%] left-[-12%] h-[2px] w-40 sm:w-48 rounded-full bg-gradient-to-r from-transparent via-[#0284C7] to-[#38BDF8] opacity-0 dark:via-[#38BDF8] dark:to-[#E0F2FE] dark:h-[1.5px]"
        style={{ animationDelay: "0.4s", animationDuration: "6.8s" }}
      />
      <span
        className="animate-shooting-star absolute top-[44%] left-[-14%] h-[2px] w-36 sm:w-44 rounded-full bg-gradient-to-r from-transparent via-[#0EA5E9] to-[#7DD3FC] opacity-0 dark:via-[#F5B942]/80 dark:to-transparent dark:h-[1.25px]"
        style={{ animationDelay: "2.8s", animationDuration: "7.8s" }}
      />
      <span
        className="animate-shooting-star absolute top-[72%] left-[-10%] h-[1.5px] w-32 sm:w-40 rounded-full bg-gradient-to-r from-transparent via-[#0284C7] to-transparent opacity-0 dark:via-[#BAE6FD] dark:to-transparent dark:h-[1px]"
        style={{ animationDelay: "5.0s", animationDuration: "8.6s" }}
      />
    </div>
  );
}
