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
    href: "/hrms/reports",
  },
  {
    icon: Star,
    number: "02",
    title: "Performance management",
    metric: "360° Appraisals",
    description:
      "Align objectives and nurture talent to unlock the potential within your organisation with structured review cycles.",
    href: "/hrms/performance",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Talent management",
    metric: "Full Lifecycle",
    description:
      "Drive your people strategy by maximising employee engagement from recruitment through career progression.",
    href: "/hrms/recruitment",
  },
];

export function FeaturesSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-[#F5FAFF] to-[#E6F2FF] text-[#0C2340] dark:bg-none dark:bg-[#06140D] dark:text-white py-24 sm:py-28 lg:py-36 border-t border-[#CFE4F7] dark:border-[#1B3B2B]/60"
      aria-labelledby="features-heading"
    >
      {/* Ambient animated starfield + soft radial glow (no vertical line cutting through cards) */}
      <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-[#39FF88]" />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[900px] max-w-full rounded-full bg-[radial-gradient(ellipse,rgba(0,200,117,0.13)_0%,rgba(6,43,24,0.06)_48%,transparent_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(0,200,117,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <ScrollReveal direction="down" className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18]/70 dark:text-[#A7FFC9]">
            Core Capabilities
          </span>
          <h2
            id="features-heading"
            className="mt-5 font-heading font-bold tracking-[-0.025em] text-[#0C2340] dark:text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.25rem)" }}
          >
            All the features you want
          </h2>
          <p className="mt-3 text-sm sm:text-base font-normal text-[#4A6580] dark:text-[#A3B5AA]">
            Ready to get started? Explore the core pillars powering high-performing HR teams.
          </p>
        </ScrollReveal>

        {/* Glassmorphic 3D Tilt Feature Cards */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} direction="up" delay={idx * 90}>
                <TiltCard3D className="glass-emerald p-6 sm:p-7 hover:border-[#38BDF8] dark:hover:border-[#39FF88]/45 group">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] shadow-sm dark:border-[#00C875]/35 dark:bg-[#062B18]/90 dark:text-[#39FF88] dark:shadow-[0_0_24px_-6px_rgba(0,200,117,0.5)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                        </div>
                        <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#0284C7]/45 dark:text-[#A7FFC9]/45">
                          {feature.number}
                        </span>
                      </div>

                      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] dark:text-[#00C875]">
                        {feature.metric}
                      </p>
                      <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0C2340] dark:text-white leading-snug">
                        {feature.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0284C7] transition-colors hover:text-[#0369A1] dark:text-[#A7FFC9] dark:hover:text-[#39FF88]"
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
              <span className="text-[#0284C7] dark:text-[#39FF88]">every device.</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed">
              Manage attendance, appraisals, goals, recruitment pipelines, and leave workflows from desktop, laptop, or mobile with enterprise speed and real-time synchronization.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/showcase"
                className="btn-cinematic-pill h-11 bg-[#0284C7] px-6 text-xs sm:text-sm font-bold text-white hover:bg-[#0369A1] dark:bg-[#00C875] dark:text-[#030705] dark:hover:bg-[#39FF88]"
              >
                Explore All 40 Modules
              </Link>
              <Link
                href="/tour"
                className="inline-flex h-11 items-center rounded-full border border-[#BAE6FD] bg-white px-6 text-xs sm:text-sm font-semibold text-[#0C2340] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#0A1B12]/70 dark:text-[#A7FFC9] dark:hover:border-[#39FF88]/60 dark:hover:text-white transition-colors"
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
