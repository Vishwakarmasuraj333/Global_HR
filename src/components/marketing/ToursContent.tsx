import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Settings,
  Sparkles,
} from "lucide-react";
import { AnimatedHeroHeading, AnimatedHeroSubtitle } from "@/components/ui/AnimatedHeroText";
import {
  SmartDashboardPreview,
  AbsenceHolidayPreview,
  PerformanceReviewPreview,
  TimeTrackingPreview,
  RecruitmentPreview,
} from "@/components/marketing/TourPreviews";
import { TourWalkthroughPlayer } from "@/components/marketing/TourWalkthroughPlayer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const AT_A_GLANCE_ITEMS = [
  "Personal details – including diversity, work permits, employment checks etc.",
  "Jobs and salary history – including multi-post and multi-currency capability",
  "Employment details – contracts and T&Cs",
  "Disciplinary and grievances",
  "Skills and competencies – linked with training and performance management",
  "Absence and holidays – work patterns, part-time calculations, holiday rules, TOIL, flexitime",
  "Benefit, Overtime and Fees management",
  "Salary modelling",
  "Flexible organisational structures",
  "Full reporting and management analytics",
];

export function ToursContent() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO BANNER — Executive smartphone + orange hex icons matching globalhruk.com/tour */}
      <section
        aria-labelledby="tour-hero-heading"
        className="relative w-full overflow-hidden bg-[#E6F3FF] text-[#0C2340] dark:bg-[#050506] dark:text-white min-h-[460px] sm:min-h-[540px] lg:min-h-[620px] flex items-center border-b border-[#CFE4F7] dark:border-[#27272A]/60"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/tour-hero.jpg"
              alt="Business executive holding smartphone with floating Global HR hexagonal module icons"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[72%_center] opacity-100 brightness-[1.01] contrast-[1.05] saturate-[1.06] dark:opacity-100 dark:brightness-[0.88] dark:contrast-[1.06] dark:saturate-[1.12] transition-all duration-500"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/30 via-transparent to-[#E6F3FF]/35 md:bg-gradient-to-r md:from-[#E6F3FF]/45 md:via-[#E6F3FF]/15 md:to-transparent dark:from-[#050506]/28 dark:via-transparent dark:to-[#050506]/35 dark:md:from-[#050506]/42 dark:md:via-[#050506]/12 dark:md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_48%_at_28%_48%,rgba(255,255,255,0.42)_0%,rgba(255,255,255,0.12)_60%,transparent_100%)] dark:bg-[radial-gradient(ellipse_48%_50%_at_28%_48%,rgba(5,5,6,0.36)_0%,rgba(5,5,6,0.10)_62%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid={false} className="text-[#38BDF8] dark:text-white opacity-30 dark:opacity-25" />

        <div className="relative z-10 mx-auto w-full max-w-[1140px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="animate-hero-down inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0284C7] shadow-sm dark:border-white/20 dark:bg-[#0D0D10]/75 dark:text-[#E4E4E7] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
              Interactive Product Tour
            </span>

            <AnimatedHeroHeading
              id="tour-hero-heading"
              text="Take a tour of Global HR"
              accentWords={2}
              align="left"
              className="mt-4 text-3xl sm:text-4xl lg:text-[46px]"
            />

            <AnimatedHeroSubtitle
              text="Check out our easy to use HR software features for yourself."
              align="left"
              startDelay={0.52}
              className="mt-3.5 text-sm sm:text-base lg:text-lg"
            />

            <div className="animate-hero-up anim-delay-3 mt-7 flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-3">
              <Link
                href="/register"
                className="btn-cinematic-pill group h-11 w-full sm:w-auto bg-[#0284C7] pl-6 pr-2 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:shadow-[0_0_28px_-6px_rgba(255,255,255,0.28)] dark:hover:bg-[#E4E4E7]"
              >
                <span>Start 14-Day Free Trial</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050506] dark:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/showcase"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-full border border-[#BAE6FD] bg-white/90 px-6 text-sm font-semibold text-[#0C2340] shadow-sm hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:border-white/25 dark:bg-[#0D0D10]/70 dark:text-white dark:hover:border-white/60 dark:hover:bg-[#18181B]/90 backdrop-blur-md transition-all duration-200"
              >
                Explore 40 Modules
              </Link>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#FFFFFF]/80"
        />
      </section>

      {/* 2. TWO FEATURE PILLARS — Access Anytime Anywhere & It's Flexible */}
      <section className="w-full bg-white py-10 sm:py-12 border-b border-[#CFE4F7] dark:bg-[#050506] dark:border-[#27272A]">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="group h-full flex items-start gap-4 rounded-2xl border border-[#CFE4F7] bg-[#F6FAFF] p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/50 hover:shadow-card dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-[#FFFFFF]/50">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#0284C7] group-hover:text-white dark:bg-[#18181B] dark:text-white dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#050506]">
                <Maximize2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-[#0C2340] dark:text-white">
                  Access Anytime Anywhere
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
                  Because Global HR is cloud-based, your employees can access it
                  from almost any device — PCs, laptops, tablets, and smartphones —
                  anywhere in the world.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <div className="group h-full flex items-start gap-4 rounded-2xl border border-[#CFE4F7] bg-[#F6FAFF] p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/50 hover:shadow-card dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-[#FFFFFF]/50">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7] transition-all duration-300 group-hover:scale-110 group-hover:rotate-45 group-hover:bg-[#0284C7] group-hover:text-white dark:bg-[#18181B] dark:text-white dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#050506]">
                <Settings className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading text-base font-bold text-[#0C2340] dark:text-white">
                  It&apos;s Flexible
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
                  Build and configure a bespoke HR platform that aligns with your
                  exact processes, policies, and approval chains — without needing
                  internal IT support.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. INTERACTIVE WALKTHROUGH BAND (replaces unavailable YouTube video) */}
      <section
        aria-label="Interactive Product Walkthrough"
        className="w-full bg-gradient-to-b from-[#E6F3FF] to-[#EFF7FF] dark:bg-none dark:bg-[#0D0D10] py-12 sm:py-16"
      >
        <ScrollReveal direction="zoom" className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          <TourWalkthroughPlayer />
        </ScrollReveal>
      </section>

      {/* 4. WHITE BAND — Save time, work smarter */}
      <section
        aria-labelledby="tour-smart-heading"
        className="w-full bg-white text-[#0C2340] dark:bg-[#050506] dark:text-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
            <h2
              id="tour-smart-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2340] dark:text-white"
            >
              Save time, work smarter
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              There is little point in having to struggle to learn a new HR
              system. We believe in more than that — an intuitive interface you
              actually love to use for daily HR tasks, reducing training time
              across your whole team.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              Easily record personal details, monitor attendance, approve leave,
              schedule shifts, and review documents from one clean hub designed
              around real HR workflows.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              Automated prompts and role-based dashboards keep everyone aligned
              and save HR managers hours every single week.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={120} className="lg:col-span-6">
            <SmartDashboardPreview />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. ACCENT BAND — Manage Absence/Holiday the Easy Way */}
      <section
        aria-labelledby="tour-absence-heading"
        className="w-full bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] text-white py-14 sm:py-16 lg:py-20 border-y border-[#0284C7]/30 dark:from-[#18181B] dark:via-[#0D0D10] dark:to-[#050506] dark:border-[#27272A]"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <ScrollReveal direction="left" delay={100} className="order-2 lg:order-1 lg:col-span-6">
            <AbsenceHolidayPreview />
          </ScrollReveal>
          <ScrollReveal direction="right" className="order-1 lg:order-2 lg:col-span-6 space-y-4">
            <h2
              id="tour-absence-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Manage Absence/Holiday the Easy Way
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              Do you still rely on spreadsheets or email chains to track staff
              leave? Our automated Absence &amp; Holiday module eliminates clash
              headaches and keeps managers informed in real time.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              Employees can view remaining balances, request annual leave, sick
              days, or TOIL from any device, while managers approve requests in
              a single click with shared team calendars.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              Configure custom accrual rules, part-time pro-rata calculations,
              carry-over limits, and regional public holidays effortlessly.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. CALLOUT STRIP — Is Global HR right for your Organisation? Buy it now. */}
      <div className="w-full border-y border-[#CFE4F7] bg-[#E8F3FF] py-5 px-4 text-center dark:border-[#27272A] dark:bg-[#0D0D10]">
        <Link
          href="/pricing-plan"
          className="group inline-flex flex-wrap items-center justify-center gap-2 font-heading text-sm sm:text-base font-bold text-[#0C2340] hover:text-[#0284C7] dark:text-white dark:hover:text-white transition-colors"
        >
          <span>Is Global HR right for your Organisation?</span>
          <span className="inline-flex items-center gap-1 underline decoration-[#0284C7]/60 underline-offset-4 group-hover:decoration-[#0284C7] dark:decoration-[#FFFFFF]/60 dark:group-hover:decoration-[#FFFFFF]">
            Buy it now
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>

      {/* 7. ACCENT BAND — Streamline performance reviews */}
      <section
        aria-labelledby="tour-performance-heading"
        className="w-full bg-gradient-to-br from-[#0C4A6E] via-[#0369A1] to-[#0284C7] text-white py-14 sm:py-16 lg:py-20 border-y border-[#0284C7]/30 dark:from-[#0D0D10] dark:via-[#18181B] dark:to-[#222228] dark:border-[#27272A]"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
            <h2
              id="tour-performance-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Streamline performance reviews
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              When it comes to performance management, whether your emphasis is
              on an annual appraisal, a regular assessment journal or getting
              feedback via 360° reviews, Global HR will facilitate the entire
              process enabling employees and their managers to record the
              details online.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              With prompts for completion and linkage with your competency
              frameworks and organisational goals, Global HR will guide each
              person through the process and help manage outcomes that will have
              a genuine development impact on pay.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              Easily manage any style of performance review, from
              straightforward yearly appraisals to multi-stage reviews
              throughout the year.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={120} className="lg:col-span-6">
            <PerformanceReviewPreview />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. WHITE BAND — Make time tracking a breeze */}
      <section
        aria-labelledby="tour-time-heading"
        className="w-full bg-white text-[#0C2340] dark:bg-[#050506] dark:text-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <ScrollReveal direction="left" delay={100} className="order-2 lg:order-1 lg:col-span-6">
            <TimeTrackingPreview />
          </ScrollReveal>
          <ScrollReveal direction="right" className="order-1 lg:order-2 lg:col-span-6 space-y-4">
            <h2
              id="tour-time-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2340] dark:text-white"
            >
              Make time tracking a breeze
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              For many organisations, timesheets are an essential business tool,
              helping to inform resourcing and drive billing. However, they can
              take up way too much of everyone&apos;s time.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              Global HR&apos;s integrated Time module helps streamline every
              aspect of time recording, from set-up and distribution of
              timesheets to authorisation and reporting.
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#0284C7] px-5 text-xs sm:text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:hover:bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5"
              >
                Try Time Module Free
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. ACCENT BAND — Improve Recruitment */}
      <section
        aria-labelledby="tour-recruitment-heading"
        className="w-full bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0C4A6E] text-white py-14 sm:py-16 lg:py-20 border-y border-[#0284C7]/30 dark:from-[#050506] dark:via-[#18181B] dark:to-[#1E1E24] dark:border-[#27272A]"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
            <h2
              id="tour-recruitment-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Improve Recruitment
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              E-recruiting helps support your complete recruitment process, from
              posting the latest jobs on your website through to scheduling
              interviews and hiring your new starters.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
              It connects you to leading free job boards, helps you capitalise on
              social media, and streamlines candidate selection, so you&apos;ll
              find the people you need faster and more effectively.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={120} className="lg:col-span-6">
            <RecruitmentPreview />
          </ScrollReveal>
        </div>
      </section>

      {/* 10. WHITE BAND — At a glance (golden puzzle hands medallion matching screenshot) */}
      <section
        aria-labelledby="tour-glance-heading"
        className="w-full bg-gradient-to-b from-[#EFF7FF] to-white text-[#0C2340] dark:bg-none dark:bg-[#050506] dark:text-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
          <ScrollReveal direction="zoom" className="lg:col-span-5 flex justify-center">
            <div className="group relative w-64 h-64 sm:w-80 sm:h-80 md:w-[360px] md:h-[360px] lg:w-[410px] lg:h-[410px] xl:w-[440px] xl:h-[440px] rounded-full overflow-hidden shadow-2xl ring-[6px] ring-[#0284C7]/25 dark:ring-[#FFFFFF]/35 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_24px_60px_rgba(2,132,199,0.28)] dark:hover:shadow-[0_24px_60px_rgba(255,255,255,0.25)]">
              <Image
                src="/images/at-a-glance-puzzle.jpg"
                alt="Two hands joining glowing golden puzzle pieces symbolising unified HR"
                fill
                sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, (max-width: 1024px) 360px, 440px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-7 space-y-4">
            <h2
              id="tour-glance-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0C2340] dark:text-white"
            >
              At a glance
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              Global HR enables you to support every aspect of your HR strategy,
              from recruitment and on-boarding right through to leave,
              attendance, talent, performance and reward. Unite, integrate and
              optimise all of your people processes and maximise the success of
              your employees.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              Global HR is a fully configurable and powerful HR and talent
              management system. Browser-based, deployed on-premises or in the
              cloud and integrated with payroll or stand-alone, it offers a
              range of modules to suit your every need.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
              At the heart of the HR system is the ability to manage all of your
              key people information in one place, including:
            </p>

            <ul className="space-y-1.5 pl-5 list-disc marker:text-[#0284C7] dark:marker:text-[#FFFFFF] text-xs sm:text-sm text-[#35506B] dark:text-[#D4D4D8] leading-relaxed">
              {AT_A_GLANCE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#0284C7] px-6 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:hover:bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5"
              >
                Start 14-Day Free Trial
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/pricing-plan"
                className="inline-flex h-11 items-center rounded-full border border-[#BAE6FD] bg-white px-6 text-sm font-semibold text-[#0C2340] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E0F2FE] dark:border-[#27272A] dark:bg-[#121216] dark:text-white dark:hover:border-[#FFFFFF]/60"
              >
                View Pricing Plans
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
