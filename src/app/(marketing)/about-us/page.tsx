import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Target,
  SlidersHorizontal,
  GraduationCap,
  Lightbulb,
  Smile,
  HeartHandshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { TrialSection } from "@/components/home/TrialSection";
import { WhyGlobalHrAccordion } from "@/components/marketing/WhyGlobalHrAccordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";

export const metadata: Metadata = {
  title: "Who We Are — About Global HR",
  description:
    "Discover what makes Global HR special, our HR philosophy, and why organisations worldwide trust our cloud-based HR software platform.",
};

interface BeliefItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const BELIEFS: BeliefItem[] = [
  {
    id: "strategic",
    title: "HR Should Be a Strategic Part of Business",
    description:
      "HR has the power to solve or improve 80% of business issues. That's why we believe HR professionals should be considered strategic business partners, instead of disconnected paper-pushers.",
    icon: Target,
  },
  {
    id: "flexible",
    title: "HR Should Be Flexible",
    description:
      "We believe HR processes should be flexible enough to cater for the demands of an ever-growing workforce — and that means scalable technology designed for a modern age of mobile technology.",
    icon: SlidersHorizontal,
  },
  {
    id: "expert-led",
    title: "HR Should Be Expert-Led",
    description:
      "Human Resources is constantly buffeted with red tape and legislation changes. In our experience, the best HR professionals are those who continue to develop their industry knowledge and expertise.",
    icon: GraduationCap,
  },
  {
    id: "resourceful",
    title: "HR Should Be Resourceful",
    description:
      "Great HR departments should be a company resource — not a drain on company resources. That's why we developed our HR software to be affordable and easy-to-use, with no need for internal IT support.",
    icon: Lightbulb,
  },
  {
    id: "fun",
    title: "HR Should Be Fun",
    description:
      "Many people see Human Resources as a dull, admin-heavy industry. We think otherwise. Just because HR professionals have a tough job to do, why shouldn't they find a way to have fun doing it?",
    icon: Smile,
  },
  {
    id: "people-focused",
    title: "HR Should Be People-Focused",
    description:
      "Human Resources would not exist if your company did not employ people. That's why we believe HR should focus less on time-consuming paperwork, and focus more on the people that make your company tick.",
    icon: HeartHandshake,
  },
];

export default function AboutUsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO BANNER — Matching globalhruk.com/about-us customer happiness theme */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative w-full overflow-hidden bg-[#E6F3FF] text-[#0C2340] dark:bg-[#050506] dark:text-white min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center border-b border-[#CFE4F7] dark:border-[#27272A]/60"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/about-hero.jpg"
              alt="Hand holding a warm yellow smiling card in a clean minimalist studio"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-[20%_center] opacity-95 brightness-[1.03] contrast-[1.02] dark:opacity-70 dark:grayscale dark:brightness-[0.82] dark:contrast-[1.18] transition-all duration-500"
            />
          </div>
        </div>

        {/* Dual-theme sky-blue / obsidian directional overlay so smiley shines on left and text pops on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F0F7FF]/80 via-[#E6F3FF]/60 to-[#DFF0FF]/75 md:bg-gradient-to-r md:from-transparent md:via-[#E6F3FF]/65 md:to-[#F0F7FF]/95 dark:from-[#050506]/80 dark:via-[#0D0D10]/55 dark:to-[#050506]/75 dark:md:from-transparent dark:md:via-[#0D0D10]/55 dark:md:to-[#050506]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/22 to-transparent dark:via-white/[0.06] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid className="text-[#38BDF8] dark:text-white opacity-60" />

        <div className="relative z-10 mx-auto w-full max-w-[1170px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="md:ml-auto md:max-w-lg lg:max-w-xl text-center md:text-left">
            <span className="animate-hero-down inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0284C7] shadow-sm dark:border-[#FFFFFF]/35 dark:bg-[#18181B]/75 dark:text-[#D4D4D8] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
              Who We Are
            </span>

            <h1
              id="about-hero-heading"
              className="animate-hero-up anim-delay-1 mt-4 font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C2340] dark:text-white leading-[1.16]"
            >
              We strive to make our customers happy
            </h1>

            <p className="animate-hero-up anim-delay-2 mt-3.5 text-sm sm:text-base lg:text-lg text-[#1E3A5F] dark:text-white/90 leading-relaxed">
              As a team we have a long track record of delivering successful HR
              solutions on an international basis.
            </p>

            <div className="animate-hero-up anim-delay-3 mt-7 flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3">
              <Link
                href="/showcase"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0284C7] px-6 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:shadow-[0_0_24px_-6px_rgba(255,255,255,0.28)] dark:hover:bg-[#FFFFFF] transition-colors"
              >
                Explore Showcase
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-[#BAE6FD] bg-white/85 px-6 text-sm font-semibold text-[#0C2340] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-white/35 dark:bg-white/15 dark:text-white dark:hover:bg-white/25 backdrop-blur-sm transition-colors"
              >
                Reach Us
              </Link>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#FFFFFF]/80"
        />
      </section>

      {/* 2. WHAT MAKES US SPECIAL? */}
      <section
        aria-labelledby="about-special-heading"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Copy */}
            <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-brand-blue-light px-3 py-1 text-xs font-semibold text-brand-dark">
                Our Story
              </span>
              <h2
                id="about-special-heading"
                className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-charcoal"
              >
                What Makes Us Special?
              </h2>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                Global HR is a software company specialising in business
                applications for Human Resources Management (HRM). Our platforms
                are delivered exclusively via the Internet (SaaS) and are
                designed for companies of all sizes.
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 font-medium border-l-4 border-brand-blue pl-4 py-1 bg-brand-blue-light/40 rounded-r-lg">
                We&apos;ve always believed that our competitors could never
                emulate the passion we have for our business and the fact that
                we only care about one thing: client satisfaction.
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                Our employees work in what we call a &ldquo;Culture of
                Innovation.&rdquo; This incredibly creative approach to working
                has brought us some of the best ideas we&apos;ve ever seen, and
                we&apos;re proud of what we&apos;ve built. It all started with
                our company philosophy, which is clearly outlined in our
                employee handbook.
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                As a team we have a long track record of delivering successful
                HR solutions on an international basis; first as client/server,
                then across the web, and now from the Cloud. We&apos;ve worked
                with companies across every business sector and of every size,
                including some of the world&apos;s largest and most demanding
                organisations.
              </p>
            </ScrollReveal>

            {/* Right Innovation Image */}
            <ScrollReveal direction="right" delay={140} className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-elevated aspect-[4/3]">
                <Image
                  src="/images/about-innovation.jpg"
                  alt="Executive holding a glowing lightbulb containing metallic gears representing Culture of Innovation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-black/45 px-4 py-2.5 text-white backdrop-blur-md">
                  <span className="text-xs sm:text-sm font-semibold">
                    Culture of Innovation
                  </span>
                  <span className="rounded-full bg-[#087CC1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    Cloud SaaS
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE THINK — 6 HR Philosophy Beliefs */}
      <section
        aria-labelledby="about-think-heading"
        className="w-full border-y border-slate-200/80 bg-[#ECEFF2] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark shadow-sm border border-slate-200/80">
              Our Philosophy
            </span>
            <h2
              id="about-think-heading"
              className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-charcoal"
            >
              What We Think
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Six principles that shape every feature we design and every client
              partnership we build.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {BELIEFS.map((belief, idx) => {
              const Icon = belief.icon;
              return (
                <ScrollReveal
                  key={belief.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={Math.floor(idx / 2) * 90}
                >
                <article
                  className="group h-full flex items-start gap-4 sm:gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/45 hover:shadow-elevated"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-brand-blue">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-xs sm:text-[13px] font-bold uppercase tracking-wide text-brand-charcoal leading-snug">
                      {belief.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {belief.description}
                    </p>
                  </div>
                </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY GLOBAL HR — Interactive 6-Pillar Accordion */}
      <section
        aria-labelledby="about-why-heading"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
            <span className="inline-block rounded-full bg-brand-blue-light px-3 py-1 text-xs font-semibold text-brand-dark">
              Platform Strengths
            </span>
            <h2
              id="about-why-heading"
              className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-charcoal"
            >
              Why Global HR
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Global HR is a web-based platform that manages employee data and
              the main processes they are involved in. It stores personal data,
              roles, and competencies — providing the necessary features to
              handle performance evaluations and corporate learning management.
            </p>
          </div>

          <ScrollReveal direction="up" delay={100} className="mx-auto max-w-4xl">
            <WhyGlobalHrAccordion />
          </ScrollReveal>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/tour"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-blue px-6 text-sm font-semibold text-white hover:bg-brand-blue-hover transition-colors"
            >
              Take the Product Tour
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing-plan"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-semibold text-brand-charcoal hover:bg-slate-50 transition-colors"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FREE TRIAL CTA */}
      <TrialSection />
    </div>
  );
}
