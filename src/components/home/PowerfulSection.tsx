"use client";

import { LayoutGrid, Lock, Route, ShieldCheck } from "lucide-react";
import { DeviceMockup } from "@/components/home/DeviceMockup";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltCard3D } from "@/components/three/MotionPrimitives";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const HIGHLIGHTS = [
  {
    icon: LayoutGrid,
    title: "Full reporting and visibility",
    description:
      "All the analysis tools you'll need to better nurture and align talent with business needs — exportable as CSV and executive dashboards.",
  },
  {
    icon: Lock,
    title: "Secure and reliable",
    description:
      "Gain total peace of mind with a single, secure storage place for all your HR documents, multi-tenant isolation, and RBAC audit trails.",
  },
  {
    icon: Route,
    title: "Your HR, your way",
    description:
      "Configurable workflows, custom leave rules, approval hierarchies, and flexible packages — the perfect fit for your growing organisation.",
  },
];

export function PowerfulSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#E6F2FF] via-[#F2F8FF] to-[#EBF5FF] py-24 sm:py-28 lg:py-36 text-[#0C2340] border-t border-[#CFE4F7] dark:bg-none dark:bg-[#030705] dark:text-white dark:border-[#1B3B2B]/60"
      aria-labelledby="powerful-heading"
    >
      {/* Atmospheric lighting + ambient animated starfield */}
      <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-[#39FF88]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.20)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(0,200,117,0.16)_0%,rgba(6,43,24,0.08)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18]/70 dark:text-[#A7FFC9]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#39FF88]" aria-hidden="true" />
            Enterprise Architecture
          </span>
          <h2
            id="powerful-heading"
            className="mt-5 font-heading font-bold tracking-[-0.025em] text-[#0C2340] dark:text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.25rem)" }}
          >
            Powerful yet simple
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A6580] dark:text-[#A3B5AA]">
            Built for security, visibility, and effortless daily HR operations at any scale.
          </p>
        </ScrollReveal>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Layered floating 3D analytics mockup */}
          <ScrollReveal direction="left" delay={140} className="order-2 lg:order-1 lg:col-span-6 flex justify-center lg:justify-start">
            <div className="w-full animate-float-slow">
              <DeviceMockup variant="blue" />
            </div>
          </ScrollReveal>

          {/* Right: Interactive 3D glass feature descriptions */}
          <div className="order-1 lg:order-2 lg:col-span-6 space-y-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} direction="right" delay={idx * 90}>
                  <TiltCard3D intensity={5} className="glass-emerald p-5 sm:p-6 hover:border-[#38BDF8] dark:hover:border-[#39FF88]/40 group">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18]/90 dark:text-[#39FF88] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#0C2340] dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
