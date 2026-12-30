"use client";

import Link from "next/link";
import { PieChart, Star, Lightbulb, ArrowUpRight } from "lucide-react";
import { DeviceMockup } from "@/components/home/DeviceMockup";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltCard3D } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const FEATURES = [
  {
    icon: PieChart,
    number: "01",
    title: "HR analytics",
    metric: "Real-Time Insights",
    description:
      "Extract meaningful insight to support strategic business decisions across headcount, retention, and workforce trends.",
    href: "/showcase",
  },
  {
    icon: Star,
    number: "02",
    title: "Performance management",
    metric: "360° Appraisals",
    description:
      "Align objectives and nurture talent to unlock the potential within your organisation with structured review cycles.",
    href: "/tour",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Talent management",
    metric: "Full Lifecycle",
    description:
      "Drive your people strategy by maximising employee engagement from recruitment through career progression.",
    href: "/showcase",
  },
];

export function FeaturesSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-[#F5FAFF] to-[#E6F2FF] text-[#0C2340] dark:bg-none dark:bg-[#0D0D10] dark:text-white py-24 sm:py-28 lg:py-36 border-t border-[#CFE4F7] dark:border-[#27272A]/60"
      aria-labelledby="features-heading"
    >
      {/* Ambient animated starfield + soft radial glow (no vertical line cutting through cards) */}
      <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-white" />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[900px] max-w-full rounded-full bg-[radial-gradient(ellipse,rgba(14,165,233,0.14)_0%,rgba(245,185,66,0.05)_48%,transparent_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(245,185,66,0.10)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <ScrollReveal direction="down" className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:border-[#38BDF8]/30 dark:bg-[#121622]/75 dark:text-[#7DD3FC]">
            Core Capabilities
          </span>
          <h2
            id="features-heading"
            className="mt-5 font-heading font-bold tracking-[-0.025em] text-[#0C2340] dark:text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.25rem)" }}
          >
            All the features you want
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#4A6580] dark:text-[#A1A1AA]">
            Ready to get started? Explore the core pillars powering high-performing HR teams.
          </p>
        </ScrollReveal>

        {/* Glassmorphic 3D Tilt Feature Cards */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} direction="up" delay={idx * 90}>
                <TiltCard3D className="glass-emerald p-6 sm:p-7 hover:border-[#38BDF8] dark:hover:border-[#38BDF8]/45 group">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] shadow-sm dark:border-[#38BDF8]/30 dark:bg-[#0D1A2B]/90 dark:text-[#38BDF8] dark:shadow-[0_0_24px_-6px_rgba(56,189,248,0.32)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                        </div>
                        <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#0284C7]/50 dark:text-[#F5B942]/75">
                          {feature.number}
                        </span>
                      </div>

                      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] dark:text-[#38BDF8]">
                        {feature.metric}
                      </p>
                      <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0C2340] dark:text-white leading-snug">
                        {feature.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0284C7] transition-colors hover:text-[#0369A1] dark:text-[#D4D4D8] dark:hover:text-white"
                    >
                      <span>Explore module</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </TiltCard3D>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Floating Multi-Device Preview */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <ScrollReveal direction="left" className="lg:col-span-5 space-y-5">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0C2340] dark:text-white leading-tight">
              One unified command center across{" "}
              <span className="text-[#0284C7] dark:text-[#38BDF8]">every device.</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed">
              Manage attendance, appraisals, goals, recruitment pipelines, and leave workflows from desktop, laptop, or mobile with enterprise speed and real-time synchronization.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/showcase"
                className="btn-cinematic-pill group h-11 bg-[#0284C7] pl-6 pr-2 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-gradient-to-r dark:from-[#0EA5E9] dark:to-[#38BDF8] dark:text-[#04101E] dark:shadow-[0_0_28px_-6px_rgba(56,189,248,0.4)] dark:hover:brightness-110"
              >
                <span>Explore All 40 Modules</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050811] dark:text-[#38BDF8]">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/tour"
                className="inline-flex h-11 items-center rounded-full border border-[#BAE6FD] bg-white px-6 text-xs sm:text-sm font-semibold text-[#0C2340] shadow-sm hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:border-[#27272A] dark:bg-[#121216]/80 dark:text-[#D4D4D8] dark:hover:border-white/60 dark:hover:bg-[#18181B] dark:hover:text-white transition-all duration-200"
              >
                Take the Tour
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={140} className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full animate-float-slow">
              <DeviceMockup variant="orange" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
