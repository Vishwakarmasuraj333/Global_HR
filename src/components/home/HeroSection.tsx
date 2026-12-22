"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { TrialForm } from "@/components/forms/TrialForm";
import { MagneticWrap } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { EmeraldSphereFallback } from "@/components/three/WebGLErrorBoundary";
import { useTheme } from "@/components/theme/ThemeProvider";

const EmeraldParticleSphere = dynamic(
  () => import("@/components/three/EmeraldParticleSphere"),
  {
    ssr: false,
    loading: () => (
      <EmeraldSphereFallback variant="hero" className="h-full w-full opacity-90" />
    ),
  }
);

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
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#E6F3FF] via-[#EFF7FF] to-[#E8F4FF] dark:bg-none dark:bg-[#030705] min-h-[max(680px,calc(100svh-74px))] flex flex-col justify-center transition-colors duration-300"
      aria-labelledby="hero-heading"
    >
      {/* Light Mode: Living Sky-Blue Stars, Grid & Drifting Orbs */}
      <SectionStarfield
        density="rich"
        showGrid
        className="block dark:hidden text-[#38BDF8]"
      />

      {/* Ambient lighting layers (Light: airy sky-blue, Dark: cinematic emerald) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_44%,rgba(56,189,248,0.28)_0%,rgba(224,242,254,0.35)_46%,transparent_80%)] dark:bg-[radial-gradient(ellipse_60%_55%_at_50%_46%,rgba(0,200,117,0.22)_0%,rgba(6,43,24,0.18)_42%,rgba(3,7,5,0.96)_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-45"
      />

      {/* Subtle architectural concentric ring backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] sm:h-[820px] sm:w-[820px] rounded-full border border-[#0284C7]/[0.12] dark:border-[#00C875]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-[440px] w-[440px] sm:h-[580px] sm:w-[580px] rounded-full border border-[#38BDF8]/[0.18] dark:border-[#39FF88]/[0.08]"
      />

      {/* Real Three.js 3D Particle Sphere — Sky-Blue in Light Mode, Emerald in Dark Mode */}
      <div className="pointer-events-none flex absolute inset-0 z-[1] items-center justify-center opacity-100">
        {mounted && (
          <EmeraldParticleSphere
            key={isDark ? "hero-em" : "hero-sky"}
            palette={isDark ? "emerald" : "sky"}
            className="h-full w-full"
          />
        )}
      </div>

      {/* Subtle vignette (Dark Mode only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_50%,rgba(3,7,5,0.06)_0%,rgba(3,7,5,0.34)_60%,rgba(3,7,5,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#EFF7FF] to-transparent dark:from-[#06140D]"
      />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/85 px-4 py-1.5 backdrop-blur-md shadow-sm dark:border-[#A7FFC9]/20 dark:bg-[#06140D]/65"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#0284C7] shadow-[0_0_10px_rgba(56,189,248,0.8)] dark:bg-[#39FF88] dark:shadow-[0_0_12px_rgba(57,255,136,0.95)] animate-pulse-glow"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1] dark:text-[#A7FFC9]">
            Global HR · Progress Starts Inside
          </span>
        </motion.div>

        {/* Cinematic Word-by-Word Graceful Top Drop-In Headline */}
        <h1
          id="hero-heading"
          className="mx-auto mt-6 max-w-5xl font-heading font-extrabold tracking-[-0.03em] text-[#0C2340] dark:text-white leading-[1.08] dark:text-emerald-glow"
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
                  className="inline-block will-change-transform bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#A7FFC9] dark:via-[#39FF88] dark:to-[#00C875]"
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
          className="mx-auto mt-5 flex max-w-2xl flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-0.5 text-base sm:text-lg lg:text-xl font-normal text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed"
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
              className="btn-cinematic-pill group h-12 bg-[#0284C7] pl-6 pr-2 text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(2,132,199,0.55)] hover:bg-[#0369A1] dark:bg-[#00C875] dark:text-[#030705] dark:shadow-[0_0_40px_-8px_rgba(0,200,117,0.8)] dark:hover:bg-[#39FF88]"
            >
              <span>Start Free Trial</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#030705] dark:text-[#39FF88]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </MagneticWrap>

          <MagneticWrap strength={0.16}>
            <Link
              href="/tour"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/85 px-6 text-sm font-semibold text-[#0C2340] backdrop-blur-md shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#A7FFC9]/25 dark:bg-[#06140D]/60 dark:text-white dark:hover:border-[#39FF88]/70 dark:hover:bg-[#062B18]/80 dark:hover:text-[#A7FFC9]"
            >
              <Play className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7] dark:fill-[#39FF88] dark:text-[#39FF88]" aria-hidden="true" />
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
          className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] sm:text-xs font-medium tracking-wide text-[#4A6580] dark:text-[#A3B5AA]"
        >
          {TRUST_SIGNALS.map((signal) => (
            <span key={signal} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-[#00C875]" aria-hidden="true" />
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
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A6580] hover:text-[#0284C7] dark:text-[#A3B5AA]/75 dark:hover:text-[#39FF88] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#0284C7] dark:text-[#39FF88]" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
