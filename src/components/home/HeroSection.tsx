"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { TrialForm } from "@/components/forms/TrialForm";
import { MagneticWrap } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const TRUST_SIGNALS = [
  "40+ Integrated HR Modules",
  "14-Day Free Trial · No Card",
  "Multi-Tenant Enterprise RBAC",
  "Real-Time Analytics & Payroll",
];

const HEADLINE_TOP = ["Make", "HR", "Process", "Quick,"];
const HEADLINE_ACCENT = ["Easy", "and", "Simple."];
const SUBTITLE_WORDS = ["HR", "Software", "for", "companies", "where", "people", "matter."];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative w-full overflow-hidden bg-[#E6F3FF] dark:bg-[#050506] min-h-[max(680px,calc(100svh-74px))] flex flex-col justify-center transition-colors duration-300"
      aria-labelledby="hero-heading"
    >
      {/* Cinematic Animated Real Desk & Global HR Laptop Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className={
            shouldReduceMotion
              ? "relative h-full w-full"
              : "animate-hero-ken-burns relative h-full w-full will-change-transform"
          }
        >
          <Image
            src="/images/hero-bg.jpg"
            alt="Global HR cloud analytics dashboard displayed on a laptop at a sunlit desk"
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover object-center opacity-85 brightness-[1.03] contrast-[1.02] dark:opacity-55 dark:grayscale dark:brightness-[0.72] dark:contrast-[1.18] transition-all duration-500"
          />
        </div>
      </div>

      {/* Theme-Aware Atmospheric Overlay (Light: Airy Sky-Blue, Dark: Luxury Monochrome Obsidian) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/78 via-[#F0F7FF]/56 to-[#E6F3FF]/88 dark:from-[#050506]/82 dark:via-[#0A0A0D]/58 dark:to-[#050506]/92"
      />
      {/* Crisp central radial readability veil behind headline (keeps outer desk photo vividly visible!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_42%,rgba(240,247,255,0.74)_0%,rgba(230,243,255,0.34)_52%,rgba(230,243,255,0.08)_100%)] dark:bg-[radial-gradient(ellipse_64%_58%_at_50%_44%,rgba(5,5,6,0.72)_0%,rgba(5,5,6,0.36)_55%,rgba(5,5,6,0.68)_100%)]"
      />

      {/* Delicate animated floating light sparkles & diagonal shimmer */}
      <SectionStarfield
        density="subtle"
        showGrid={false}
        className="text-[#38BDF8] dark:text-white opacity-60 dark:opacity-55"
      />

      {/* Soft slow drifting ambient sheen beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/[0.06] blur-2xl"
      />

      {/* Subtle film grain in Dark Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-35"
      />

      {/* Bottom seamless blend into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-[#EFF7FF] to-transparent dark:from-[#0D0D10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/60 to-transparent dark:via-white/30"
      />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/90 px-4 py-1.5 backdrop-blur-md shadow-sm dark:border-white/20 dark:bg-[#0D0D10]/75"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#0284C7] shadow-[0_0_10px_rgba(56,189,248,0.8)] dark:bg-white dark:shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse-glow"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1] dark:text-[#E4E4E7]">
            Global HR · Progress Starts Inside
          </span>
        </motion.div>

        {/* Cinematic Word-by-Word Graceful Top Drop-In Headline */}
        <h1
          id="hero-heading"
          className="mx-auto mt-6 max-w-5xl font-heading font-extrabold tracking-[-0.03em] text-[#0C2340] dark:text-white leading-[1.08] drop-shadow-[0_2px_18px_rgba(255,255,255,0.65)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          style={{ fontSize: "clamp(2.05rem, 5.4vw, 4.75rem)" }}
          aria-label="Make HR Process Quick, Easy and Simple."
        >
          <span className="flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1" aria-hidden="true">
            {HEADLINE_TOP.map((word, idx) => (
              <span
                key={`top-${word}`}
                className="inline-block overflow-hidden pb-[0.10em] pt-[0.06em] -mb-[0.10em]"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: "-125%", scale: 0.94, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: "0%", scale: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.14 + idx * 0.16,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>

          <span className="mt-1 flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1" aria-hidden="true">
            {HEADLINE_ACCENT.map((word, idx) => (
              <span
                key={`acc-${word}`}
                className="inline-block overflow-hidden pb-[0.14em] pt-[0.06em] -mb-[0.14em]"
              >
                <motion.span
                  className="inline-block will-change-transform bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-white dark:via-[#E4E4E7] dark:to-[#A1A1AA]"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: "-125%", scale: 0.94, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: "0%", scale: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.88,
                    delay: 0.82 + idx * 0.18,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* Word-by-Word Subtitle Drop-In */}
        <p
          className="mx-auto mt-5 flex max-w-2xl flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-0.5 text-base sm:text-lg lg:text-xl font-medium text-[#1E3A5F] dark:text-[#D4D4D8] leading-relaxed drop-shadow-[0_1px_10px_rgba(255,255,255,0.7)] dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
          aria-label="HR Software for companies where people matter."
        >
          {SUBTITLE_WORDS.map((word, idx) => (
            <span key={`sub-${word}-${idx}`} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden="true">
              <motion.span
                className="inline-block will-change-transform"
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: "-105%" }
                }
                animate={{ opacity: 1, y: "0%" }}
                transition={{
                  duration: 0.62,
                  delay: 1.38 + idx * 0.085,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>

        {/* Primary Magnetic CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticWrap>
            <a
              href="#hero-trial-form"
              className="btn-cinematic-pill group h-12 bg-[#0284C7] pl-6 pr-2 text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(2,132,199,0.55)] hover:bg-[#0369A1] dark:bg-white dark:text-[#050506] dark:shadow-[0_0_32px_-8px_rgba(255,255,255,0.45)] dark:hover:bg-[#E4E4E7]"
            >
              <span>Start Free Trial</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050506] dark:text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </MagneticWrap>

          <MagneticWrap strength={0.16}>
            <Link
              href="/tour"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/90 px-6 text-sm font-semibold text-[#0C2340] backdrop-blur-md shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-white/25 dark:bg-[#0D0D10]/70 dark:text-white dark:hover:border-white/60 dark:hover:bg-[#18181B]/90"
            >
              <Play className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7] dark:fill-white dark:text-white" aria-hidden="true" />
              <span>Explore Platform</span>
            </Link>
          </MagneticWrap>
        </motion.div>

        {/* Glassmorphic Animated Free Trial Form */}
        <motion.div
          id="hero-trial-form"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 scroll-mt-24"
        >
          <div className="hidden dark:block">
            <TrialForm variant="hero" sourceForm="hero" />
          </div>
          <div className="block dark:hidden">
            <TrialForm variant="light" sourceForm="hero" />
          </div>
        </motion.div>

        {/* Minimal Trust Dock */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.48 }}
          className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] sm:text-xs font-semibold tracking-wide text-[#0C2340]/85 dark:text-[#D4D4D8]"
        >
          {TRUST_SIGNALS.map((signal) => (
            <span key={signal} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-white" aria-hidden="true" />
              {signal}
            </span>
          ))}
        </motion.div>

        {/* Subtle Scroll Indicator */}
        <motion.a
          href="#features-heading"
          aria-label="Scroll to HR Features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0C2340]/80 hover:text-[#0284C7] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#0284C7] dark:text-white" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
