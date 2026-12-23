"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { TrialForm } from "@/components/forms/TrialForm";
import { MagneticWrap } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const HEADLINE_TOP = ["Make", "HR", "Process", "Quick,"];
const HEADLINE_ACCENT = ["Easy", "and", "Simple."];
const SUBTITLE_WORDS = ["HR", "Software", "for", "companies", "where", "people", "matter."];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const heroTextRef = React.useRef<HTMLDivElement>(null);
  // Observe the static outer wrapper (never transformed off-screen) so every word ALWAYS animates cleanly and replays on re-entry
  const isInView = useInView(heroTextRef, { once: false, amount: 0.08 });
  const showText = Boolean(shouldReduceMotion) || isInView;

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
            quality={95}
            sizes="100vw"
            className="object-cover object-center opacity-100 brightness-[1.01] contrast-[1.05] saturate-[1.06] dark:opacity-100 dark:brightness-[0.88] dark:contrast-[1.06] dark:saturate-[1.08] transition-all duration-500"
          />
        </div>
      </div>

      {/* Crystal-Clear Theme-Aware Veil (keeps desk photo sharp, colorful & vivid in both modes!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/30 via-transparent to-[#E6F3FF]/35 dark:from-[#050506]/30 dark:via-transparent dark:to-[#050506]/38"
      />
      {/* Ultra-light localized text halo strictly behind headline (no milky fog over laptop/desk!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_36%_at_50%_38%,rgba(255,255,255,0.46)_0%,rgba(255,255,255,0.16)_58%,transparent_100%)] dark:bg-[radial-gradient(ellipse_50%_38%_at_50%_39%,rgba(5,5,6,0.38)_0%,rgba(5,5,6,0.14)_60%,transparent_100%)]"
      />

      {/* Delicate floating ambient sparkles (kept subtle so photo stays crisp & clean) */}
      <SectionStarfield
        density="subtle"
        showGrid={false}
        className="text-[#38BDF8] dark:text-white opacity-30 dark:opacity-25"
      />

      {/* Soft slow drifting ambient sheen beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
      />

      {/* Subtle film grain in Dark Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-20"
      />

      {/* Crisp short bottom blend into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-16 bg-gradient-to-t from-[#EFF7FF] to-transparent dark:from-[#0D0D10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/60 to-transparent dark:via-white/30"
      />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
        {/* Static wrapper observed by useInView so child word animations always trigger & replay cleanly */}
        <div ref={heroTextRef}>
          {/* Eyebrow pill */}
          <motion.div
            initial={false}
            animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
            className="mx-auto mt-6 max-w-5xl font-heading font-extrabold tracking-[-0.03em] text-[#0C2340] dark:text-white leading-[1.08] drop-shadow-[0_2px_14px_rgba(255,255,255,0.95)] dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
            style={{ fontSize: "clamp(2.05rem, 5.4vw, 4.75rem)" }}
            aria-label="Make HR Process Quick, Easy and Simple."
          >
            <span className="flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1" aria-hidden="true">
              {HEADLINE_TOP.map((word, idx) => (
                <React.Fragment key={`top-${word}`}>
                  <span className="inline-block overflow-hidden pb-[0.10em] pt-[0.06em] -mb-[0.10em]">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={false}
                      animate={
                        showText
                          ? { opacity: 1, y: "0%", scale: 1 }
                          : { opacity: 0, y: "-115%", scale: 0.94 }
                      }
                      transition={{
                        duration: 0.72,
                        delay: showText ? 0.08 + idx * 0.14 : 0,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {idx < HEADLINE_TOP.length - 1 ? <span className="sr-only"> </span> : null}
                </React.Fragment>
              ))}
            </span>

            <span className="mt-1 flex flex-wrap items-baseline justify-center gap-x-[0.26em] gap-y-1" aria-hidden="true">
              {HEADLINE_ACCENT.map((word, idx) => (
                <React.Fragment key={`acc-${word}`}>
                  <span className="inline-block overflow-hidden pb-[0.14em] pt-[0.06em] -mb-[0.14em]">
                    <motion.span
                      className="inline-block will-change-transform bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-white dark:via-[#E4E4E7] dark:to-[#A1A1AA]"
                      initial={false}
                      animate={
                        showText
                          ? { opacity: 1, y: "0%", scale: 1 }
                          : { opacity: 0, y: "-115%", scale: 0.94 }
                      }
                      transition={{
                        duration: 0.75,
                        delay: showText ? 0.64 + idx * 0.16 : 0,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {idx < HEADLINE_ACCENT.length - 1 ? <span className="sr-only"> </span> : null}
                </React.Fragment>
              ))}
            </span>
          </h1>

          {/* Word-by-Word Subtitle Drop-In */}
          <p
            className="mx-auto mt-5 flex max-w-2xl flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-0.5 text-base sm:text-lg lg:text-xl font-semibold text-[#0C2340] dark:text-white leading-relaxed drop-shadow-[0_1px_12px_rgba(255,255,255,0.95)] dark:drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]"
            aria-label="HR Software for companies where people matter."
          >
            {SUBTITLE_WORDS.map((word, idx) => (
              <span key={`sub-${word}-${idx}`} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden="true">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={false}
                  animate={
                    showText ? { opacity: 1, y: "0%" } : { opacity: 0, y: "-105%" }
                  }
                  transition={{
                    duration: 0.54,
                    delay: showText ? 1.12 + idx * 0.075 : 0,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>
        </div>

        {/* Primary Magnetic CTA Actions */}
        <motion.div
          initial={false}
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
          initial={false}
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
      </div>
    </section>
  );
}
