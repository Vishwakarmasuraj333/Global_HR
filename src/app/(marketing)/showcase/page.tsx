import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MonitorCog,
  Shuffle,
  UsersRound,
  HelpCircle,
  Monitor,
  Tablet,
  Smartphone,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { DeviceMockup } from "@/components/home/DeviceMockup";
import { TrialSection } from "@/components/home/TrialSection";
import { ShowcaseModulesClient } from "@/components/marketing/ShowcaseModulesClient";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { AnimatedHeroHeading, AnimatedHeroSubtitle } from "@/components/ui/AnimatedHeroText";
import {
  SHOWCASE_MODULES,
  SHOWCASE_SERVICE_PILLARS,
  type ServiceIconName,
} from "@/config/showcase-modules";

export const metadata: Metadata = {
  title: "Showcase — 40+ Cloud HR Modules",
  description:
    "Explore Global HR's complete cloud-based HR solution featuring 40 integrated modules across attendance, leave, recruitment, performance, payroll prep, and enterprise security.",
};

const SERVICE_ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  MonitorCog,
  Shuffle,
  UsersRound,
  HelpCircle,
};

const HERO_HIGHLIGHTS = [
  `${SHOWCASE_MODULES.length} Integrated Modules`,
  "Cloud & Mobile Ready",
  "Free Data Migration",
  "UK Support Desk (9am–5pm)",
];

export default function ShowcasePage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO BANNER — Executive cupping-hands backdrop matching globalhruk.com/showcase */}
      <section
        aria-labelledby="showcase-hero-heading"
        className="relative w-full overflow-hidden bg-[#E6F3FF] text-[#0C2340] dark:bg-[#050506] dark:text-white min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex items-start sm:items-center border-b border-[#CFE4F7] dark:border-[#27272A]/60"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/showcase-hero.jpg"
              alt="Business executive holding open hands framing Global HR cloud solution"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[50%_72%] opacity-100 brightness-[1.12] contrast-[1.04] saturate-[1.06] dark:opacity-100 dark:brightness-[0.90] dark:contrast-[1.06] dark:saturate-[1.08] transition-all duration-500"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/35 via-transparent to-[#E6F3FF]/35 dark:from-[#050506]/28 dark:via-transparent dark:to-[#050506]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_40%,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.34)_56%,transparent_100%)] dark:bg-[radial-gradient(ellipse_52%_42%_at_50%_42%,rgba(5,5,6,0.36)_0%,rgba(5,5,6,0.12)_62%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid={false} className="text-[#38BDF8] dark:text-white opacity-30 dark:opacity-25" />

        <div className="relative z-10 mx-auto max-w-[1170px] px-4 pt-12 pb-32 sm:px-6 sm:pt-12 sm:pb-36 lg:px-8 lg:pt-14 lg:pb-40 text-center">
          <span className="animate-hero-down inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#0284C7] shadow-sm dark:border-white/20 dark:bg-[#0D0D10]/75 dark:text-[#E4E4E7] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
            Product Showcase
          </span>

          <AnimatedHeroHeading
            id="showcase-hero-heading"
            text="Global HR : Cloud based complete HR Solution"
            accentWords={2}
            align="center"
            className="mx-auto mt-5 max-w-3xl text-3xl sm:text-4xl lg:text-[46px]"
          />

          <AnimatedHeroSubtitle
            text="Everything a company needs to manage its most important asset: its Human Resources."
            align="center"
            startDelay={0.62}
            className="mx-auto mt-4 max-w-xl text-sm sm:text-base lg:text-lg"
          />

          <div className="animate-hero-up anim-delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#modules-grid"
              className="btn-cinematic-pill group h-11 w-full sm:w-auto bg-[#0284C7] pl-6 pr-2 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:shadow-[0_0_28px_-6px_rgba(255,255,255,0.28)] dark:hover:bg-[#E4E4E7]"
            >
              <span>Explore All {SHOWCASE_MODULES.length} Modules</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050506] dark:text-white">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
            <Link
              href="/register"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-[#BAE6FD] bg-white/90 px-6 text-sm font-semibold text-[#0C2340] shadow-sm hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:border-white/25 dark:bg-[#0D0D10]/70 dark:text-white dark:hover:border-white/60 dark:hover:bg-[#18181B]/90 backdrop-blur-md transition-all duration-200"
            >
              Start 14-Day Free Trial
            </Link>
          </div>

          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2.5 rounded-2xl border border-[#CFE4F7] bg-white/95 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0C2340] shadow-md backdrop-blur-md dark:border-white/15 dark:bg-[#0D0D10]/75 dark:text-white/90">
            {HERO_HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-white"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#38BDF8]/70"
        />
      </section>

      {/* 2. ONE-STOP HR SOLUTION — 4 Service Pillars */}
      <section
        aria-labelledby="showcase-services-heading"
        className="w-full bg-white py-14 sm:py-16 lg:py-20 dark:bg-[#050506]"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="showcase-services-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2340] dark:text-white"
            >
              Offering a one-stop HR solution for small and medium businesses.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA]">
              Customise Global HR to suit your needs and reflect your brand.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {SHOWCASE_SERVICE_PILLARS.map((pillar, idx) => {
              const Icon = SERVICE_ICON_MAP[pillar.icon];
              return (
                <ScrollReveal
                  key={pillar.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={Math.floor(idx / 2) * 120}
                >
                <div
                  className="group h-full flex items-start gap-4 sm:gap-5 rounded-2xl border border-[#CFE4F7] bg-[#F6FAFF] p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0284C7]/50 hover:shadow-elevated dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-[#FFFFFF]/50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7] transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#0284C7] group-hover:text-white group-hover:shadow-md dark:bg-[#18181B] dark:text-white dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#050506]">
                    <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#0C2340] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WORK SMARTER, WORK BETTER — Complete 40-Module Showcase Grid */}
      <section
        id="modules-grid"
        aria-labelledby="showcase-modules-heading"
        className="w-full scroll-mt-20 border-y border-[#CFE4F7] bg-gradient-to-b from-[#EFF7FF] via-[#F6FAFF] to-[#E6F2FF] dark:border-[#27272A] dark:bg-none dark:bg-[#0D0D10] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <span className="inline-block rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-1 text-xs font-semibold text-[#0284C7] dark:bg-[#0EA5E9]/15 dark:border-[#38BDF8]/35 dark:text-[#7DD3FC]">
              Complete Module Suite
            </span>
            <h2
              id="showcase-modules-heading"
              className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2340] dark:text-white"
            >
              Work Smarter, Work Better.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed">
              Global HR is a cloud-based Human Resources solution that provides
              businesses with an easy way to manage their day-to-day HR needs.
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed">
              We understand that for many companies, managing HR with
              spreadsheets can get in the way of the important stuff — like
              growing your business — which is why we created it.
            </p>
          </div>

          <ShowcaseModulesClient />
        </div>
      </section>

      {/* 4. CROSS-DEVICE RESPONSIVE EXPERIENCE */}
      <section className="w-full py-14 sm:py-16 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] text-white border-y border-[#0284C7]/30 dark:from-[#18181B] dark:via-[#0D0D10] dark:to-[#050506] dark:border-[#27272A]">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <ScrollReveal direction="left">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              Multi-Device Workspace
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold leading-tight">
              Built for Every Screen in Your Organisation
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
              Give HR managers and employees instant one-click access to
              attendance, performance appraisals, goal tracking, recruitment,
              leave management, and the company directory from anywhere.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-white/95">
              <span className="inline-flex items-center gap-1.5">
                <Monitor className="h-4 w-4" aria-hidden="true" /> Desktop
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Tablet className="h-4 w-4" aria-hidden="true" /> Tablet
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-4 w-4" aria-hidden="true" /> Mobile
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={120}>
            <div className="animate-float-slow">
              <DeviceMockup variant="orange" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="w-full py-14 sm:py-16 bg-white dark:bg-[#050506]">
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <ScrollReveal direction="left" delay={120} className="order-2 lg:order-1 rounded-2xl border border-[#CFE4F7] bg-gradient-to-br from-[#E6F3FF] to-[#F4F9FF] p-6 sm:p-8 shadow-elevated dark:border-[#27272A] dark:from-[#0D0D10] dark:to-[#121216]">
            <div className="animate-float-slow">
              <DeviceMockup variant="blue" />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="inline-block rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0284C7] dark:border-[#FFFFFF]/35 dark:bg-[#18181B] dark:text-white">
              Executive Suite
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-[#0C2340] dark:text-white leading-tight">
              Enterprise Analytics &amp; Document Security
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed">
              Track headcount, review completion, leave balances, and policy
              compliance in real time — backed by centralised document storage
              and server-enforced access control.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0284C7] dark:text-white">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              Role-Based Security &amp; Audit Logging Built In
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pricing-plan"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0284C7] px-6 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:hover:bg-[#FFFFFF] transition-colors"
              >
                Explore Plans
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full border border-[#BAE6FD] bg-white px-6 text-sm font-semibold text-[#0C2340] hover:bg-[#E0F2FE] dark:border-[#27272A] dark:bg-[#121216] dark:text-white dark:hover:border-[#FFFFFF]/60 transition-colors"
              >
                Schedule a Walkthrough
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. FREE TRIAL CTA */}
      <TrialSection />
    </div>
  );
}
