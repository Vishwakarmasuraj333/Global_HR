"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Users,
  Clock,
  Wallet,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import dynamic from "next/dynamic";
import { TrialForm } from "@/components/forms/TrialForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { useTheme } from "@/components/theme/ThemeProvider";

const EmeraldWaveSphereCanvas = dynamic(
  () =>
    import("@/components/three/EmeraldWaveSphere").then(
      (mod) => mod.EmeraldWaveSphereCanvas
    ),
  { ssr: false }
);

const GUARANTEES = [
  "14-day full workspace access",
  "No credit card required",
  "Cancel anytime · instant setup",
];

const HUB_NODES = [
  {
    id: "employees",
    label: "Employees",
    sub: "Core Directory",
    badge: "Synced",
    href: "/showcase",
    icon: Users,
    desktopPos: "sm:top-6 sm:left-0 lg:left-2",
    delay: "0s",
  },
  {
    id: "attendance",
    label: "Attendance",
    sub: "Live Tracking",
    badge: "Real-Time",
    href: "/tour",
    icon: Clock,
    desktopPos: "sm:top-6 sm:right-0 lg:right-2",
    delay: "0.7s",
  },
  {
    id: "payroll",
    label: "Payroll",
    sub: "PDF Payslips",
    badge: "Automated",
    href: "/pricing-plan",
    icon: Wallet,
    desktopPos: "sm:bottom-6 sm:left-0 lg:left-2",
    delay: "1.4s",
  },
  {
    id: "analytics",
    label: "Analytics",
    sub: "RBAC & Reports",
    badge: "Protected",
    href: "/showcase",
    icon: BarChart3,
    desktopPos: "sm:bottom-6 sm:right-0 lg:right-2",
    delay: "2.1s",
  },
];

export function TrialSection() {
  const { isDark } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#EDF6FF] via-[#F5FAFF] to-[#E6F2FF] py-24 sm:py-28 lg:py-32 text-[#0C2340] border-t border-[#CFE4F7] dark:bg-none dark:bg-[#050811] dark:text-white dark:border-[#27272A]"
      aria-labelledby="cta-heading"
    >
      {/* Subtle 3D Blue-White-Gold Dotted Wave Sphere backdrop */}
      {mounted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[26%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] opacity-25 dark:opacity-45"
        >
          <EmeraldWaveSphereCanvas palette={isDark ? "dark" : "sky"} className="h-full w-full" />
        </div>
      )}

      {/* Delicate dual-theme twinkling stars & architectural grid */}
      <SectionStarfield
        density="subtle"
        showGrid
        variant="orbital"
        className="text-[#38BDF8] dark:text-[#BAE6FD] opacity-75 dark:opacity-55"
      />

      {/* Ambient radial depth aura (Sky-Blue Light / Soft Platinum Dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 h-[480px] w-[760px] rounded-full bg-[radial-gradient(ellipse,rgba(56,189,248,0.22)_0%,rgba(224,242,254,0.18)_48%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(ellipse,rgba(255,255,255,0.09)_0%,rgba(24,24,27,0.12)_48%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        {/* Precision Enterprise Connected HR Hub Diagram (100% crisp SVG + GPU motion, zero lumpy WebGL) */}
        <ScrollReveal direction="zoom" className="mx-auto mb-10 max-w-[880px]">
          <div className="relative mx-auto flex flex-col items-center justify-center sm:h-[340px] lg:h-[360px]">
            {/* Crisp Vector Circuit Architecture + Animated Data-Flow Pulses (Desktop / Tablet) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 880 360"
              fill="none"
              className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
            >
              {/* Concentric precision architectural rings */}
              <circle
                cx="440"
                cy="180"
                r="102"
                className="stroke-[#0284C7]/25 dark:stroke-white/20"
                strokeWidth="1"
              />
              <circle
                cx="440"
                cy="180"
                r="134"
                className="stroke-[#38BDF8]/30 dark:stroke-white/15"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="440"
                cy="180"
                r="164"
                className="stroke-[#0284C7]/15 dark:stroke-white/10"
                strokeWidth="1"
              />

              {/* Cardinal crosshair ticks */}
              <line x1="440" y1="6" x2="440" y2="30" className="stroke-[#0284C7]/25 dark:stroke-white/20" strokeWidth="1" />
              <line x1="440" y1="330" x2="440" y2="354" className="stroke-[#0284C7]/25 dark:stroke-white/20" strokeWidth="1" />

              {/* Static subtle base circuit tracks */}
              <path
                d="M232 68 C312 68, 326 146, 376 164"
                className="stroke-[#0284C7]/22 dark:stroke-white/18"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M648 68 C568 68, 554 146, 504 164"
                className="stroke-[#0284C7]/22 dark:stroke-white/18"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M232 292 C312 292, 326 214, 376 196"
                className="stroke-[#0284C7]/22 dark:stroke-white/18"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M648 292 C568 292, 554 214, 504 196"
                className="stroke-[#0284C7]/22 dark:stroke-white/18"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Animated luminous data-flow signal pulses along all 4 tracks */}
              <path
                d="M232 68 C312 68, 326 146, 376 164"
                className="animate-circuit-flow stroke-[#0284C7] dark:stroke-white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="24 156"
              />
              <path
                d="M648 68 C568 68, 554 146, 504 164"
                className="animate-circuit-flow-slow stroke-[#0EA5E9] dark:stroke-[#E4E4E7]"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="24 156"
              />
              <path
                d="M232 292 C312 292, 326 214, 376 196"
                className="animate-circuit-flow-slow stroke-[#0EA5E9] dark:stroke-[#E4E4E7]"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="24 156"
              />
              <path
                d="M648 292 C568 292, 554 214, 504 196"
                className="animate-circuit-flow stroke-[#0284C7] dark:stroke-white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="24 156"
              />

              {/* Crisp anchor terminal dots */}
              {[
                [232, 68],
                [648, 68],
                [232, 292],
                [648, 292],
                [376, 164],
                [504, 164],
                [376, 196],
                [504, 196],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx < 4 ? "3.5" : "4.2"}
                  className="fill-white stroke-[#0284C7] dark:fill-[#050506] dark:stroke-white"
                  strokeWidth="2"
                />
              ))}
            </svg>

            {/* Elevated Center Hub: Precision Orbital Rings + Continuously Spinning Global HR Emblem */}
            <div className="relative flex h-[176px] w-[176px] sm:h-[200px] sm:w-[200px] items-center justify-center">
              {/* Soft outer ambient ring glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,transparent_70%)] blur-xl"
              />

              {/* Outer rotating dotted orbit ring with glowing satellite node */}
              <span
                aria-hidden="true"
                className="animate-logo-orbit absolute inset-0 rounded-full border border-dashed border-[#0284C7]/45 dark:border-white/35"
              >
                <span className="absolute -top-[4.5px] left-1/2 -translate-x-1/2 h-[9px] w-[9px] rounded-full bg-[#0284C7] ring-4 ring-[#0284C7]/20 dark:bg-white dark:ring-white/25" />
                <span className="absolute -bottom-[3.5px] left-1/2 -translate-x-1/2 h-[7px] w-[7px] rounded-full bg-[#38BDF8] dark:bg-[#A1A1AA]" />
              </span>

              {/* Middle subtle solid ring */}
              <span
                aria-hidden="true"
                className="absolute inset-5 rounded-full border border-[#BAE6FD]/90 bg-white/40 backdrop-blur-sm dark:border-white/15 dark:bg-white/[0.03]"
              />

              {/* Core Medallion with razor-thin sweeping conic energy border */}
              <div className="relative flex h-[116px] w-[116px] sm:h-[130px] sm:w-[130px] items-center justify-center rounded-full shadow-[0_22px_50px_-10px_rgba(2,132,199,0.42)] dark:shadow-[0_22px_54px_-10px_rgba(255,255,255,0.24)]">
                {/* Pulsing radar echo ring */}
                <span
                  aria-hidden="true"
                  className="animate-ping absolute inset-0 rounded-full border border-[#0284C7]/35 dark:border-white/30 [animation-duration:3.4s]"
                />
                {/* Sweeping conic highlight border (cross-browser solid disc shield) */}
                <span
                  aria-hidden="true"
                  className="animate-logo-orbit-reverse absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(186,230,253,0.5)_0deg,rgba(2,132,199,1)_85deg,rgba(56,189,248,1)_130deg,rgba(186,230,253,0.3)_185deg,rgba(186,230,253,0.5)_360deg)] dark:bg-[conic-gradient(from_0deg,rgba(63,63,70,0.65)_0deg,rgba(255,255,255,1)_85deg,rgba(228,228,231,0.95)_130deg,rgba(63,63,70,0.4)_185deg,rgba(63,63,70,0.65)_360deg)]"
                />
                {/* Crisp solid inner glass disc holding the spinning Global HR globe */}
                <div className="relative z-10 flex h-[calc(100%-6px)] w-[calc(100%-6px)] items-center justify-center rounded-full bg-white p-3.5 dark:bg-[#0B0B0E]">
                  <div className="animate-globe-spin relative h-full w-full will-change-transform">
                    <Image
                      src="/images/global-hr-globe.png"
                      alt="Global HR emblem"
                      fill
                      sizes="130px"
                      className="object-contain drop-shadow-[0_4px_10px_rgba(2,132,199,0.28)] dark:drop-shadow-[0_0_12px_rgba(255,255,255,0.22)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Precision Connected Module Cards (floating on sm+, clean 2x2 grid on mobile) */}
            <div className="mt-6 grid w-full max-w-[380px] grid-cols-2 gap-3 sm:mt-0 sm:contents">
              {HUB_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <Link
                    key={node.id}
                    href={node.href}
                    style={{ animationDelay: node.delay }}
                    className={`group animate-float-slow sm:absolute ${node.desktopPos} z-20 flex flex-col gap-2 rounded-2xl border border-[#CFE4F7] bg-white p-3.5 text-left shadow-[0_14px_34px_-14px_rgba(2,132,199,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_18px_38px_-10px_rgba(2,132,199,0.34)] dark:border-[#27272A] dark:bg-[#111115] dark:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.85)] dark:hover:border-white/55 dark:hover:bg-[#18181C] dark:hover:shadow-[0_0_28px_-8px_rgba(255,255,255,0.22)] sm:w-[228px]`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0284C7] group-hover:text-white dark:border-white/15 dark:bg-[#18181B] dark:text-white dark:group-hover:bg-white dark:group-hover:text-[#050506]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA] bg-[#F4F9FF] px-2 py-0.5 text-[10px] font-semibold text-[#0369A1] dark:border-white/15 dark:bg-[#18181B] dark:text-[#D4D4D8]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-white animate-pulse" aria-hidden="true" />
                        {node.badge}
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-1.5">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold text-[#0C2340] dark:text-white leading-tight">
                          {node.label}
                        </p>
                        <p className="truncate text-[11px] font-medium text-[#516A84] dark:text-[#A1A1AA] mt-0.5">
                          {node.sub}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0284C7]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0284C7] dark:text-white/40 dark:group-hover:text-white" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="down">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7] shadow-sm backdrop-blur-md dark:border-white/20 dark:bg-[#111115] dark:text-[#E4E4E7]">
            <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
            Launch Your Workspace
          </span>

          <h2
            id="cta-heading"
            className="mt-5 font-heading font-extrabold tracking-[-0.028em] text-[#0C2340] dark:text-white leading-[1.08]"
            style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.75rem)" }}
          >
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#7DD3FC] dark:via-[#FFFFFF] dark:to-[#FDE68A]">
              get started?
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#4A6580] dark:text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
            Try our free 14 day trial and see if our product is right for your
            business. No credit card, no hassle!
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={120} className="mt-10 sm:mt-12">
          <div className="dark:block hidden">
            <TrialForm variant="hero" sourceForm="cta_section" />
          </div>
          <div className="block dark:hidden">
            <TrialForm variant="light" sourceForm="cta_section" />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={190} className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#4A6580] dark:text-[#A1A1AA]">
          {GUARANTEES.map((g) => (
            <span key={g} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
              {g}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 text-[#0369A1] dark:text-[#D4D4D8]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
            Tenant-isolated PostgreSQL
          </span>
        </ScrollReveal>
      </div>
    </section>
  );
}
