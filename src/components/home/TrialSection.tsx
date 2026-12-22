"use client";

import * as React from "react";
import dynamic from "next/dynamic";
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
} from "lucide-react";
import { TrialForm } from "@/components/forms/TrialForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { EmeraldSphereFallback } from "@/components/three/WebGLErrorBoundary";
import { useTheme } from "@/components/theme/ThemeProvider";

const EmeraldWaveSphere = dynamic(
  () => import("@/components/three/EmeraldWaveSphere"),
  {
    ssr: false,
    loading: () => <EmeraldSphereFallback variant="cta" className="h-full w-full" />,
  }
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
    href: "/hrms/employees",
    icon: Users,
    desktopPos: "sm:top-4 sm:left-0 lg:left-2",
    delay: "0s",
  },
  {
    id: "attendance",
    label: "Attendance",
    sub: "Live Tracking",
    href: "/hrms/attendance",
    icon: Clock,
    desktopPos: "sm:top-4 sm:right-0 lg:right-2",
    delay: "0.7s",
  },
  {
    id: "payroll",
    label: "Payroll",
    sub: "PDF Payslips",
    href: "/hrms/payroll",
    icon: Wallet,
    desktopPos: "sm:bottom-6 sm:left-0 lg:left-2",
    delay: "1.3s",
  },
  {
    id: "analytics",
    label: "Analytics",
    sub: "RBAC & Reports",
    href: "/hrms/reports",
    icon: BarChart3,
    desktopPos: "sm:bottom-6 sm:right-0 lg:right-2",
    delay: "1.9s",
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
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#EDF6FF] via-[#F4F9FF] to-[#E6F2FF] py-24 sm:py-28 lg:py-36 text-[#0C2340] border-t border-[#CFE4F7] dark:bg-none dark:bg-[#030705] dark:text-white dark:border-[#1B3B2B]/70"
      aria-labelledby="cta-heading"
    >
      {/* Animated twinkling stars, subtle grid & shooting streaks */}
      <SectionStarfield density="cta" showGrid className="text-[#38BDF8] dark:text-[#39FF88]" />

      {/* Atmospheric concentric nebula & halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 h-[540px] w-[780px] rounded-full bg-[radial-gradient(ellipse,rgba(56,189,248,0.24)_0%,rgba(224,242,254,0.22)_45%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(ellipse,rgba(0,200,117,0.22)_0%,rgba(6,43,24,0.12)_45%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        {/* Enterprise Connected HR Ecosystem Diagram around Live 3D Wave Sphere */}
        <ScrollReveal direction="zoom" className="mx-auto mb-8 max-w-[780px]">
          <div className="relative mx-auto flex flex-col items-center justify-center sm:h-[340px] lg:h-[370px]">
            {/* SVG Connector Spokes + Rotating Orbital Rings (Desktop / Tablet) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 780 370"
              fill="none"
              className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="ghr-spoke-sky" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284C7" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="ghr-spoke-em" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00C875" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#39FF88" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#00C875" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Dashed concentric outer rings */}
              <circle
                cx="390"
                cy="185"
                r="148"
                className="stroke-[#0284C7]/25 dark:stroke-[#39FF88]/22"
                strokeWidth="1.1"
                strokeDasharray="4 7"
              />
              <circle
                cx="390"
                cy="185"
                r="174"
                className="stroke-[#38BDF8]/25 dark:stroke-[#00C875]/18"
                strokeWidth="1"
              />

              {/* Tilted elliptical orbit arcs */}
              <ellipse
                cx="390"
                cy="185"
                rx="240"
                ry="88"
                transform="rotate(-14 390 185)"
                className="stroke-[#0284C7]/35 dark:stroke-[#39FF88]/30"
                strokeWidth="1.2"
              />
              <ellipse
                cx="390"
                cy="185"
                rx="235"
                ry="82"
                transform="rotate(16 390 185)"
                className="stroke-[#38BDF8]/35 dark:stroke-[#00C875]/28"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />

              {/* Connector lines from center globe to the 4 module nodes */}
              <path
                d="M195 62 L275 112"
                stroke={isDark ? "url(#ghr-spoke-em)" : "url(#ghr-spoke-sky)"}
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
              <path
                d="M585 62 L505 112"
                stroke={isDark ? "url(#ghr-spoke-em)" : "url(#ghr-spoke-sky)"}
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
              <path
                d="M195 304 L275 256"
                stroke={isDark ? "url(#ghr-spoke-em)" : "url(#ghr-spoke-sky)"}
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
              <path
                d="M585 304 L505 256"
                stroke={isDark ? "url(#ghr-spoke-em)" : "url(#ghr-spoke-sky)"}
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
              {/* Glowing anchor dots */}
              {[
                [275, 112],
                [505, 112],
                [275, 256],
                [505, 256],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="4"
                  className="fill-[#0284C7] dark:fill-[#39FF88]"
                />
              ))}
            </svg>

            {/* Spinning halo ring directly hugging the unclipped 3D Wave Sphere + Global HR Emblem Core */}
            <div className="relative flex h-[250px] w-[250px] sm:h-[310px] sm:w-[310px] items-center justify-center">
              <div
                aria-hidden="true"
                className="animate-spin-slow pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-[#0284C7]/40 dark:border-[#39FF88]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(0,200,117,0.20)_0%,transparent_72%)] blur-xl"
              />
              {mounted && (
                <EmeraldWaveSphere
                  key={isDark ? "cta-em" : "cta-sky"}
                  palette={isDark ? "emerald" : "sky"}
                  className="relative z-10 h-full w-full"
                />
              )}

              {/* Elevated Global HR Brand Core Medallion centered inside the 3D Wave Sphere */}
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <div className="relative flex h-[96px] w-[96px] sm:h-[118px] sm:w-[118px] items-center justify-center rounded-full shadow-[0_18px_46px_-8px_rgba(2,132,199,0.45)] dark:shadow-[0_18px_50px_-8px_rgba(0,200,117,0.5)]">
                  {/* Soft pulsing inner halo ring */}
                  <span
                    aria-hidden="true"
                    className="animate-ping absolute inset-0 rounded-full border border-[#38BDF8]/40 dark:border-[#39FF88]/35 [animation-duration:3.2s]"
                  />
                  {/* Outer dotted orbital track + glowing satellite dot */}
                  <span
                    aria-hidden="true"
                    className="animate-logo-orbit absolute -inset-[10px] rounded-full border border-dotted border-[#0284C7]/50 dark:border-[#39FF88]/50"
                  >
                    <span className="absolute -top-[3.5px] left-1/2 -translate-x-1/2 h-[7px] w-[7px] rounded-full bg-[#0284C7] shadow-[0_0_10px_rgba(2,132,199,0.9)] dark:bg-[#39FF88] dark:shadow-[0_0_12px_rgba(57,255,136,1)]" />
                  </span>
                  {/* Razor-thin sweeping conic energy arc (cross-browser, zero mask artifacts) */}
                  <span
                    aria-hidden="true"
                    className="animate-logo-orbit-reverse absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(186,230,253,0.55)_0deg,rgba(2,132,199,0.95)_85deg,rgba(56,189,248,1)_125deg,rgba(186,230,253,0.35)_175deg,rgba(186,230,253,0.55)_360deg)] dark:bg-[conic-gradient(from_0deg,rgba(27,59,43,0.7)_0deg,rgba(0,200,117,0.95)_85deg,rgba(57,255,136,1)_125deg,rgba(27,59,43,0.55)_175deg,rgba(27,59,43,0.7)_360deg)]"
                  />
                  {/* Crisp solid inner glass disc shielding the gradient so only a razor-thin ring glows */}
                  <div className="relative z-10 flex h-[calc(100%-6px)] w-[calc(100%-6px)] items-center justify-center rounded-full bg-white p-3 dark:bg-[#06140D]">
                    {/* Smoothly rotating Global HR pure-globe emblem */}
                    <div className="animate-globe-spin relative h-full w-full will-change-transform">
                      <Image
                        src="/images/global-hr-globe.png"
                        alt="Global HR emblem"
                        fill
                        sizes="112px"
                        className="object-contain drop-shadow-[0_4px_10px_rgba(2,132,199,0.28)] dark:drop-shadow-[0_0_10px_rgba(57,255,136,0.35)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Connected Glass Module Nodes (floating on sm+, clean 2x2 grid on mobile) */}
            <div className="mt-4 grid w-full max-w-[360px] grid-cols-2 gap-2.5 sm:mt-0 sm:contents">
              {HUB_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <Link
                    key={node.id}
                    href={node.href}
                    style={{ animationDelay: node.delay }}
                    className={`group animate-float-slow sm:absolute ${node.desktopPos} z-20 flex items-center gap-2.5 rounded-2xl border border-[#BAE6FD] bg-white/90 px-3.5 py-2.5 text-left shadow-[0_12px_32px_-12px_rgba(2,132,199,0.22)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_16px_36px_-10px_rgba(2,132,199,0.38)] dark:border-[#1B3B2B] dark:bg-[#06140D]/90 dark:shadow-[0_14px_36px_-12px_rgba(0,0,0,0.85)] dark:hover:border-[#39FF88]/70 dark:hover:shadow-[0_0_28px_-6px_rgba(0,200,117,0.45)] sm:w-[192px]`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0284C7] group-hover:text-white dark:border-[#00C875]/35 dark:bg-[#0A1B12] dark:text-[#39FF88] dark:group-hover:bg-[#00C875] dark:group-hover:text-[#030705]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0C2340] dark:text-white leading-tight">
                        {node.label}
                      </p>
                      <p className="truncate text-[10.5px] font-medium text-[#4A6580] dark:text-[#A3B5AA] mt-0.5">
                        {node.sub}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="down">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7] backdrop-blur-md dark:border-[#00C875]/35 dark:bg-[#062B18]/80 dark:text-[#A7FFC9]">
            <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#39FF88]" aria-hidden="true" />
            Launch Your Workspace
          </span>

          <h2
            id="cta-heading"
            className="mt-5 font-heading font-extrabold tracking-[-0.028em] text-[#0C2340] dark:text-white leading-[1.08] dark:text-emerald-glow"
            style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.75rem)" }}
          >
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#A7FFC9] dark:via-[#39FF88] dark:to-[#00C875]">
              get started?
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#4A6580] dark:text-[#A3B5AA] max-w-xl mx-auto leading-relaxed">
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

        <ScrollReveal direction="up" delay={190} className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#4A6580] dark:text-[#A3B5AA]">
          {GUARANTEES.map((g) => (
            <span key={g} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#00C875]" aria-hidden="true" />
              {g}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 text-[#0369A1] dark:text-[#A7FFC9]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#39FF88]" aria-hidden="true" />
            Tenant-isolated PostgreSQL
          </span>
        </ScrollReveal>
      </div>
    </section>
  );
}
