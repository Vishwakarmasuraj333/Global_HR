"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, ShieldCheck, Globe2, Activity } from "lucide-react";
import { TrialForm } from "@/components/forms/TrialForm";
import { MagneticWrap } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { useTheme } from "@/components/theme/ThemeProvider";

// Lazy-load WebGL 3D Particle Globe on client only (zero SSR cost, graceful fallback)
const EmeraldParticleSphereCanvas = dynamic(
  () =>
    import("@/components/three/EmeraldParticleSphere").then(
      (mod) => mod.EmeraldParticleSphereCanvas
    ),
  { ssr: false }
);

const HEADLINE_TOP = ["Make", "HR", "Process", "Quick,"];
const HEADLINE_ACCENT = ["Easy", "and", "Simple."];
const SUBTITLE_WORDS = ["HR", "Software", "for", "companies", "where", "people", "matter."];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { isDark } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const heroTextRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(heroTextRef, { once: true, amount: 0.01 });
  // Always visible immediately on SSR, reduced-motion, or mobile so the headline is never blank
  const [isReducedCss, setIsReducedCss] = React.useState(false);
  const showText = !mounted || Boolean(shouldReduceMotion) || isReducedCss || isInView;

  React.useEffect(() => {
    setMounted(true);
    setIsReducedCss(Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
  }, []);

  const activeDark = mounted ? isDark : false;

  return (
    <section
      className="relative w-full overflow-hidden bg-[#E6F3FF] dark:bg-[#050811] min-h-[max(720px,calc(100svh-74px))] flex flex-col justify-center transition-colors duration-500"
      aria-labelledby="hero-heading"
    >
      {/* Atmospheric Real Desk Photo Layer (crisp in Light, moody deep-navy blend in Dark) */}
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
            className="object-cover object-center opacity-75 brightness-[1.03] contrast-[1.04] saturate-[1.05] dark:opacity-[0.16] dark:brightness-[0.65] dark:contrast-[1.15] dark:saturate-[0.7] transition-all duration-700"
          />
        </div>
      </div>

      {/* Deep Cinematic Midnight Navy Atmosphere (Dark Mode) / Luminous Sky Wash (Light Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4FAFF]/70 via-[#F8FCFF]/45 to-[#EFF7FF]/80 dark:from-[#04070F]/80 dark:via-[#060C1A]/60 dark:to-[#050506]/95"
      />
      {/* Split Blue (left) + Restrained Gold (right) Cinematic Volumetric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_30%_45%,rgba(56,189,248,0.22)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_52%_58%_at_28%_44%,rgba(14,165,233,0.24)_0%,rgba(2,132,199,0.08)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_76%_48%,rgba(245,185,66,0.10)_0%,transparent_68%)] dark:bg-[radial-gradient(ellipse_46%_54%_at_76%_48%,rgba(245,185,66,0.16)_0%,rgba(212,161,74,0.05)_44%,transparent_72%)]"
      />

      {/* Interactive 3D Global HR Particle Globe (Blue · White · Gold) */}
      <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden">
        {mounted && !shouldReduceMotion && (
          <EmeraldParticleSphereCanvas
            palette={activeDark ? "dark" : "sky"}
            className="h-[115%] w-[115%] max-w-[1400px] opacity-45 dark:opacity-95 transition-opacity duration-700"
          />
        )}
      </div>

      {/* Atmospheric bokeh dust & horizon glow */}
      <SectionStarfield
        density="rich"
        variant="horizon"
        showGrid={false}
        className="z-[2] text-[#38BDF8] dark:text-[#BAE6FD] opacity-55 dark:opacity-65"
      />

      {/* Subtle architectural dark vignette behind text for crystal-clear legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(ellipse_50%_40%_at_50%_40%,rgba(255,255,255,0.62)_0%,rgba(255,255,255,0.18)_58%,transparent_100%)] dark:bg-[radial-gradient(ellipse_48%_40%_at_50%_40%,rgba(5,8,17,0.48)_0%,rgba(5,8,17,0.18)_62%,transparent_100%)]"
      />

      {/* Subtle drifting cinematic sheen beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 z-[3] w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-[#38BDF8]/[0.05] blur-2xl"
      />

      {/* Subtle film grain in Dark Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 z-[3] film-grain opacity-25"
      />

      {/* Bottom blend & blue-gold hairline transition into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-20 bg-gradient-to-t from-[#EFF7FF] to-transparent dark:from-[#0D0D10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/65 to-transparent dark:from-transparent dark:via-[#38BDF8]/55 dark:to-transparent"
      />

      {/* Subtle floating enterprise telemetry chips (desktop xl+ only — clean, never overlaps text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex absolute left-8 top-[28%] z-[6] animate-float-slow items-center gap-2.5 rounded-full border border-[#CFE4F7] bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold text-[#0C2340] shadow-sm backdrop-blur-md dark:border-[#38BDF8]/25 dark:bg-[#0B1220]/70 dark:text-[#E0F2FE]"
      >
        <Globe2 className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
        <span>40 Integrated HR Modules</span>
      </div>
      <div
        aria-hidden="true"
        style={{ animationDelay: "1.4s" }}
        className="pointer-events-none hidden xl:flex absolute right-8 top-[34%] z-[6] animate-float-slow items-center gap-2.5 rounded-full border border-[#CFE4F7] bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold text-[#0C2340] shadow-sm backdrop-blur-md dark:border-[#F5B942]/30 dark:bg-[#141008]/65 dark:text-[#FDE68A]"
      >
        <Activity className="h-3.5 w-3.5 text-[#D4A14A] dark:text-[#F5B942]" />
        <span>Multi-Tenant RBAC Platform</span>
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
        <div ref={heroTextRef}>
          {/* Eyebrow pill */}
          <motion.div
            initial={false}
            animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/90 px-4 py-1.5 backdrop-blur-md shadow-sm dark:border-[#38BDF8]/30 dark:bg-[#0B1220]/75"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#0284C7] shadow-[0_0_10px_rgba(56,189,248,0.85)] dark:bg-[#F5B942] dark:shadow-[0_0_10px_rgba(245,185,66,0.85)] animate-pulse-glow"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1] dark:text-[#E0F2FE]">
              Global HR · Progress Starts Inside
            </span>
          </motion.div>

          {/* Cinematic Word-by-Word Top Drop-In Headline */}
          <h1
            id="hero-heading"
            className="mx-auto mt-6 max-w-5xl font-heading font-extrabold tracking-[-0.03em] text-[#0C2340] dark:text-white leading-[1.06] drop-shadow-[0_2px_16px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)]"
            style={{ fontSize: "clamp(2.1rem, 5.5vw, 4.9rem)" }}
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
                        delay: showText ? 0.08 + idx * 0.13 : 0,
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
              {HEADLINE_ACCENT.map((word, idx) => {
                const wordGradient =
                  idx === 0
                    ? "bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] dark:from-[#38BDF8] dark:to-[#BAE6FD]"
                    : idx === 1
                      ? "bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] dark:from-[#E0F2FE] dark:to-[#FFFFFF]"
                      : "bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#FDE68A] dark:to-[#F5B942]";
                return (
                  <React.Fragment key={`acc-${word}`}>
                    <span className="inline-block overflow-hidden pb-[0.14em] pt-[0.06em] -mb-[0.14em]">
                      <motion.span
                        className={`inline-block will-change-transform bg-clip-text text-transparent ${wordGradient}`}
                        initial={false}
                        animate={
                          showText
                            ? { opacity: 1, y: "0%", scale: 1 }
                            : { opacity: 0, y: "-115%", scale: 0.94 }
                        }
                        transition={{
                          duration: 0.75,
                          delay: showText ? 0.62 + idx * 0.15 : 0,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {idx < HEADLINE_ACCENT.length - 1 ? <span className="sr-only"> </span> : null}
                  </React.Fragment>
                );
              })}
            </span>
          </h1>

          {/* Word-by-Word Subtitle Drop-In */}
          <p
            className="mx-auto mt-5 flex max-w-2xl flex-wrap items-baseline justify-center gap-x-[0.28em] gap-y-0.5 text-base sm:text-lg lg:text-xl font-semibold text-[#0C2340] dark:text-[#E4E4E7] leading-relaxed drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]"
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
                    delay: showText ? 1.08 + idx * 0.07 : 0,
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
              className="btn-cinematic-pill group h-12 bg-[#0284C7] pl-6 pr-2 text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(2,132,199,0.55)] hover:bg-[#0369A1] dark:bg-gradient-to-r dark:from-[#0EA5E9] dark:to-[#38BDF8] dark:text-[#04101E] dark:shadow-[0_0_32px_-8px_rgba(56,189,248,0.55)] dark:hover:brightness-110"
            >
              <span>Start Free Trial</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050811] dark:text-[#38BDF8]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </MagneticWrap>

          <MagneticWrap strength={0.16}>
            <Link
              href="/tour"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white/90 px-6 text-sm font-semibold text-[#0C2340] backdrop-blur-md shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-white/20 dark:bg-[#0D111D]/75 dark:text-white dark:hover:border-[#F5B942]/55 dark:hover:bg-[#141A29]/90"
            >
              <Play className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7] dark:fill-[#F5B942] dark:text-[#F5B942]" aria-hidden="true" />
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

        {/* Subtle trust strip (frosted pill in Light Mode for razor-sharp readability over desk photo) */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 rounded-full border border-[#CFE4F7]/90 bg-white/85 px-5 py-2 text-[11px] font-semibold text-[#1E3A5F] shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0B1220]/60 dark:text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              14-day free trial
            </span>
            <span className="h-1 w-1 rounded-full bg-[#0284C7]/45 dark:bg-[#F5B942]/65" aria-hidden="true" />
            <span>No credit card required</span>
            <span className="h-1 w-1 rounded-full bg-[#0284C7]/45 dark:bg-[#F5B942]/65" aria-hidden="true" />
            <span>Tenant-isolated PostgreSQL &amp; RBAC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
