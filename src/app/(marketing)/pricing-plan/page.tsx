import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PricingShowcaseClient } from "@/components/marketing/PricingShowcaseClient";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { TrialForm } from "@/components/forms/TrialForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Pricing Plans — Packages for All Startup Sizes",
  description:
    "Explore Global HR's transparent pricing packages: Essential (FREE), Standard (£9.99), Professional (£19.99), Enterprise (£59.99), and Custom (£219.99) per user/month.",
};

const HERO_BADGES = [
  "No Credit Card for Free Trial",
  "On-Demand Module Add-Ons",
  "Up to 25% Support Discount",
  "Multi-Company & SSL Ready",
];

export default function PricingPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO BANNER — Matching globalhruk.com/pricing-plan */}
      <section
        aria-labelledby="pricing-hero-heading"
        className="relative w-full overflow-hidden bg-[#E6F3FF] text-[#0C2340] dark:bg-[#050506] dark:text-white min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center border-b border-[#CFE4F7] dark:border-[#27272A]/60"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/pricing-hero.jpg"
              alt="Professional working on a laptop at a wooden desk in a modern office"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-[75%_32%] opacity-90 brightness-[1.03] contrast-[1.03] dark:opacity-75 dark:grayscale dark:brightness-[0.84] dark:contrast-[1.18] transition-all duration-500"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_64%_at_50%_46%,rgba(240,247,255,0.78)_0%,rgba(230,243,255,0.38)_54%,rgba(230,243,255,0.08)_100%)] dark:bg-[radial-gradient(ellipse_58%_66%_at_50%_48%,rgba(5,5,6,0.74)_0%,rgba(5,5,6,0.38)_56%,rgba(5,5,6,0.22)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/22 to-transparent dark:via-white/[0.06] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid className="text-[#38BDF8] dark:text-white opacity-60" />

        <div className="relative z-10 mx-auto max-w-[1170px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 text-center">
          <span className="animate-hero-down inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#0284C7] shadow-sm dark:border-[#FFFFFF]/35 dark:bg-[#18181B]/75 dark:text-[#D4D4D8] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
            Pricing Plans
          </span>

          <h1
            id="pricing-hero-heading"
            className="animate-hero-up anim-delay-1 mx-auto mt-4 max-w-3xl font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0C2340] dark:text-white leading-[1.15]"
          >
            Packages for all startup sizes
          </h1>

          <p className="animate-hero-up anim-delay-2 mx-auto mt-3.5 max-w-2xl text-sm sm:text-base lg:text-lg text-[#4A6580] dark:text-white/85 leading-relaxed">
            Global HR has created an affordable pricing model that reflects the
            size of your organisation.
          </p>

          <div className="animate-hero-up anim-delay-3 mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0284C7] px-6 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:shadow-[0_0_28px_-6px_rgba(255,255,255,0.28)] dark:hover:bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#compare-plans"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-[#BAE6FD] bg-white/85 px-6 text-sm font-semibold text-[#0C2340] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 backdrop-blur-sm transition-colors"
            >
              Compare All 5 Plans
            </a>
          </div>

          <ul className="mx-auto mt-9 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-[#CFE4F7]/90 bg-white/80 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0C2340] shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#0D0D10]/70 dark:text-white/90">
            {HERO_BADGES.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#FFFFFF]/80"
        />
      </section>

      {/* 2. INTRO + 5-TIER PRICING CARDS + FULL COMPARISON MATRIX */}
      <section
        aria-labelledby="pricing-packages-heading"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-[#F6FAFF] to-[#E6F2FF] dark:bg-none dark:bg-[#0D0D10] py-14 sm:py-16 lg:py-20"
      >
        <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-white opacity-75" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="mx-auto max-w-4xl mb-10 sm:mb-12">
            <h2
              id="pricing-packages-heading"
              className="font-heading text-2xl sm:text-3xl font-bold text-center text-[#0C2340] dark:text-white"
            >
              Packages for all startup sizes
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 text-sm text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed text-center sm:text-left">
              <p>
                Global HR has created an affordable pricing model that reflects
                the size of your organisation. Our charges are transparent and
                based on the functions you wish to use as well as the number of
                staff you employ.
              </p>
              <p>
                We also offer a free trial so you can be confident in the system
                before you part with any money. Scale up or add functional
                modules on demand whenever your team grows.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="zoom" delay={100}>
            <PricingShowcaseClient />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. BOTTOM CTA — "Is Global HR right for your business?" */}
      <section
        aria-labelledby="pricing-cta-heading"
        className="relative w-full overflow-hidden border-t border-[#CFE4F7] bg-gradient-to-b from-[#E6F2FF] to-[#EFF7FF] dark:border-[#27272A] dark:bg-none dark:bg-[#050506] py-14 sm:py-16 lg:py-20"
      >
        <SectionStarfield density="subtle" showGrid className="text-[#38BDF8] dark:text-white opacity-70" />
        <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="down">
            <h2
              id="pricing-cta-heading"
              className="font-heading text-2xl sm:text-3xl font-bold text-[#0C2340] dark:text-white"
            >
              Is Global HR right for your business?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA]">
              Contact us for a personalised tour — or launch your free trial right
              away.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100} className="mt-8 sm:mt-10">
            <TrialForm variant="light" sourceForm="cta_section" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
