"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedHeroHeadingProps {
  id?: string;
  text: string;
  accentWords?: number;
  className?: string;
  align?: "center" | "left";
  style?: React.CSSProperties;
}

/**
 * Shared graceful word-by-word top drop-in animation matching the Home hero.
 * Observes a static outer wrapper (never transformed off-screen) with initial={false}
 * so SSR and first paint are always visible, while still animating & replaying cleanly on scroll.
 */
export function AnimatedHeroHeading({
  id,
  text,
  accentWords = 0,
  className,
  align = "center",
  style,
}: AnimatedHeroHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = React.useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.01 });
  const [mounted, setMounted] = React.useState(false);
  const [isReducedCss, setIsReducedCss] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
    setIsReducedCss(Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
  }, []);
  const show = !mounted || Boolean(shouldReduceMotion) || isReducedCss || isInView;
  const words = React.useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);
  const accentStart = accentWords > 0 ? Math.max(0, words.length - accentWords) : words.length;

  return (
    <h1
      id={id}
      ref={ref}
      style={style}
      aria-label={text}
      className={cn(
        "font-heading font-extrabold tracking-[-0.028em] text-[#0C2340] dark:text-white leading-[1.1] drop-shadow-[0_2px_16px_rgba(255,255,255,0.95)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]",
        className
      )}
    >
      <span
        className={cn(
          "flex flex-wrap items-baseline gap-x-[0.26em] gap-y-1",
          align === "center" ? "justify-center" : "justify-center md:justify-start"
        )}
        aria-hidden="true"
      >
        {words.map((word, idx) => {
          const isAccent = idx >= accentStart;
          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden pb-[0.12em] pt-[0.04em] -mb-[0.12em]"
            >
              <motion.span
                className={cn(
                  "inline-block will-change-transform",
                  isAccent &&
                    "bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#38BDF8] dark:via-[#E0F2FE] dark:to-[#FDE68A]"
                )}
                initial={false}
                animate={
                  show
                    ? { opacity: 1, y: "0%", scale: 1 }
                    : { opacity: 0, y: "-115%", scale: 0.94 }
                }
                transition={{
                  duration: 0.68,
                  delay: show ? 0.06 + idx * 0.1 : 0,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </span>
    </h1>
  );
}

interface AnimatedHeroSubtitleProps {
  text: string;
  className?: string;
  align?: "center" | "left";
  startDelay?: number;
}

export function AnimatedHeroSubtitle({
  text,
  className,
  align = "center",
  startDelay = 0.48,
}: AnimatedHeroSubtitleProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = React.useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.01 });
  const [mounted, setMounted] = React.useState(false);
  const [isReducedCss, setIsReducedCss] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
    setIsReducedCss(Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
  }, []);
  const show = !mounted || Boolean(shouldReduceMotion) || isReducedCss || isInView;
  const words = React.useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);

  return (
    <p
      ref={ref}
      aria-label={text}
      className={cn(
        "flex flex-wrap items-baseline gap-x-[0.26em] gap-y-0.5 font-semibold text-[#0C2340] dark:text-white leading-relaxed drop-shadow-[0_1px_14px_rgba(255,255,255,0.95)] dark:drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]",
        align === "center" ? "justify-center" : "justify-center md:justify-start",
        className
      )}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pb-[0.06em]"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={false}
            animate={show ? { opacity: 1, y: "0%" } : { opacity: 0, y: "-105%" }}
            transition={{
              duration: 0.5,
              delay: show ? startDelay + Math.min(idx * 0.045, 0.72) : 0,
              ease: [0.19, 1, 0.22, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </p>
  );
}
