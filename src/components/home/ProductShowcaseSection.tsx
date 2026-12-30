"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TiltCard3D } from "@/components/three/MotionPrimitives";
import {
  BarChart3,
  Clock,
  Wallet,
  Briefcase,
  Award,
  FileSpreadsheet,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { cn } from "@/lib/utils";

interface ShowcaseTab {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  kpis: Array<{ label: string; value: string; delta: string }>;
  bars: number[];
  rows: Array<{ name: string; status: string; progress: string }>;
}

const TABS: ShowcaseTab[] = [
  {
    id: "analytics",
    label: "Employee Analytics",
    title: "Live workforce intelligence in one glance",
    subtitle:
      "Track headcount velocity, retention health, department balance, and real-time HR metrics backed by PostgreSQL.",
    icon: BarChart3,
    href: "/tour",
    kpis: [
      { label: "Active Staff", value: "248", delta: "+8.4%" },
      { label: "Retention", value: "96.2%", delta: "+2.1%" },
      { label: "Departments", value: "12", delta: "Synced" },
    ],
    bars: [52, 68, 61, 82, 74, 91, 86, 95],
    rows: [
      { name: "Engineering", status: "Active", progress: "94%" },
      { name: "People & HR", status: "Active", progress: "98%" },
      { name: "Commercial", status: "Growing", progress: "87%" },
    ],
  },
  {
    id: "attendance",
    label: "Attendance",
    title: "Effortless daily check-ins & shift oversight",
    subtitle:
      "Monitor on-site, remote, and late arrivals across teams with real-time presence dashboards and instant status flags.",
    icon: Clock,
    href: "/showcase",
    kpis: [
      { label: "Present Today", value: "231", delta: "93.1%" },
      { label: "Remote", value: "64", delta: "Hybrid" },
      { label: "Late Flags", value: "3", delta: "-40%" },
    ],
    bars: [88, 92, 85, 95, 91, 89, 96, 93],
    rows: [
      { name: "Morning Shift", status: "Verified", progress: "96%" },
      { name: "Hybrid Remote", status: "Verified", progress: "92%" },
      { name: "Leave Coverage", status: "Balanced", progress: "100%" },
    ],
  },
  {
    id: "payroll",
    label: "Payroll",
    title: "Accurate payroll runs & instant PDF payslips",
    subtitle:
      "Calculate gross-to-net compensation, generate downloadable branded PDF payslips, and keep full audit accountability.",
    icon: Wallet,
    href: "/pricing-plan",
    kpis: [
      { label: "Cycle Status", value: "Ready", delta: "Locked" },
      { label: "Payslips PDF", value: "248", delta: "100%" },
      { label: "Variance", value: "0.0%", delta: "Audited" },
    ],
    bars: [72, 75, 78, 82, 80, 88, 91, 94],
    rows: [
      { name: "Base Salaries", status: "Approved", progress: "100%" },
      { name: "Allowances", status: "Verified", progress: "98%" },
      { name: "Tax & Deductions", status: "Audited", progress: "100%" },
    ],
  },
  {
    id: "recruitment",
    label: "Recruitment",
    title: "Modern applicant tracking from post to hire",
    subtitle:
      "Publish vacancies, advance candidates through interview stages, and convert top talent straight into employee records.",
    icon: Briefcase,
    href: "/showcase",
    kpis: [
      { label: "Open Roles", value: "14", delta: "+3 New" },
      { label: "Candidates", value: "126", delta: "Active" },
      { label: "Interviews", value: "18", delta: "This wk" },
    ],
    bars: [42, 60, 74, 58, 83, 76, 89, 92],
    rows: [
      { name: "Senior Engineer", status: "Final Stage", progress: "85%" },
      { name: "HR Business Partner", status: "Screening", progress: "62%" },
      { name: "Product Designer", status: "Offer Sent", progress: "95%" },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    title: "360° appraisals aligned with company goals",
    subtitle:
      "Run structured quarterly or annual review cycles, track ratings consistently, and nurture measurable career growth.",
    icon: Award,
    href: "/tour",
    kpis: [
      { label: "Avg Score", value: "4.6", delta: "/ 5.0" },
      { label: "Completed", value: "91%", delta: "+12%" },
      { label: "Goals On Track", value: "184", delta: "Q4 Live" },
    ],
    bars: [64, 72, 76, 84, 81, 88, 92, 96],
    rows: [
      { name: "Leadership Track", status: "Completed", progress: "96%" },
      { name: "Core OKRs", status: "In Review", progress: "88%" },
      { name: "Growth Plans", status: "Active", progress: "91%" },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    title: "Instant executive exports & audit clarity",
    subtitle:
      "Export employees, attendance, leave, and payroll datasets to CSV with strict tenant scoping and permission checks.",
    icon: FileSpreadsheet,
    href: "/showcase",
    kpis: [
      { label: "Export Types", value: "6", delta: "CSV/PDF" },
      { label: "Tenant Safe", value: "100%", delta: "RBAC" },
      { label: "Audit Trail", value: "Live", delta: "Logged" },
    ],
    bars: [58, 66, 79, 73, 86, 81, 90, 97],
    rows: [
      { name: "Headcount CSV", status: "Ready", progress: "100%" },
      { name: "Payroll Summary", status: "Ready", progress: "100%" },
      { name: "Leave Balance Report", status: "Ready", progress: "100%" },
    ],
  },
];

function AnimatedKpiValue({ raw }: { raw: string }) {
  const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const [display, setDisplay] = React.useState(raw);

  React.useEffect(() => {
    if (!match) {
      setDisplay(raw);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(raw);
      return;
    }
    const prefix = match[1];
    const target = Number(match[2]);
    const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;
    const suffix = match[3];
    const duration = 680;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${val}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(raw);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [raw]); // eslint-disable-line react-hooks/exhaustive-deps

  return <>{display}</>;
}

export function ProductShowcaseSection() {
  const [activeId, setActiveId] = React.useState<string>(TABS[0].id);
  const [hoveredBar, setHoveredBar] = React.useState<number | null>(null);
  const current = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const CurrentIcon = current.icon;

  return (
    <section
      aria-labelledby="showcase-preview-heading"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#E6F2FF] via-[#F4F9FF] to-[#E8F4FF] py-24 sm:py-28 lg:py-36 text-[#0C2340] border-t border-[#CFE4F7] dark:bg-none dark:bg-[#0D0D10] dark:text-white dark:border-[#27272A]/60"
    >
      <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-white" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-1/3 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:border-[#FFFFFF]/35 dark:bg-[#18181B]/70 dark:text-[#D4D4D8]">
            Interactive Product Showcase
          </span>
          <h2
            id="showcase-preview-heading"
            className="mt-5 font-heading font-bold tracking-[-0.025em] text-[#0C2340] dark:text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.25rem)" }}
          >
            Built for every{" "}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent dark:from-[#7DD3FC] dark:via-[#FFFFFF] dark:to-[#FDE68A]">
              people workflow.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A6580] dark:text-[#A1A1AA]">
            Explore live previews of Global HR&apos;s integrated modules across analytics, attendance, payroll, hiring, appraisals, and reporting.
          </p>
        </ScrollReveal>

        {/* Interactive Module Switcher */}
        <div
          role="tablist"
          aria-label="Global HR product modules preview"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border",
                  active
                    ? "border-[#0284C7] bg-[#0284C7] text-white shadow-[0_8px_22px_-6px_rgba(2,132,199,0.55)] dark:border-[#38BDF8]/70 dark:bg-gradient-to-r dark:from-[#0EA5E9] dark:to-[#38BDF8] dark:text-[#04101E] dark:shadow-[0_0_26px_-6px_rgba(56,189,248,0.42)]"
                    : "border-[#CFE4F7] bg-white/85 text-[#4A6580] hover:border-[#0284C7]/60 hover:text-[#0C2340] dark:border-[#27272A] dark:bg-[#121216]/80 dark:text-[#A1A1AA] dark:hover:border-[#38BDF8]/50 dark:hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Layered Interactive Stage */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="glass-emerald rounded-2xl p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] dark:border-[#38BDF8]/35 dark:bg-[#0E1B2D] dark:text-[#38BDF8]">
                  <CurrentIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:text-[#F5B942]">
                  {current.label}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-[#0C2340] dark:text-white leading-snug">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A6580] dark:text-[#A1A1AA]">
                  {current.subtitle}
                </p>

                <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#0369A1] dark:text-[#D4D4D8]">
                  {current.rows.map((r) => (
                    <li key={r.name} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0284C7] dark:text-white shrink-0" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0C2340] dark:text-white">{r.name}</strong> — {r.status}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={current.href}
                    className="btn-cinematic-pill group h-11 bg-[#0284C7] pl-6 pr-2 text-xs sm:text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-white dark:text-[#050506] dark:shadow-[0_0_28px_-6px_rgba(255,255,255,0.28)] dark:hover:bg-[#E4E4E7]"
                  >
                    <span>Open {current.label}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050506] dark:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Layered 3D Interactive Analytics Window */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.97 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard3D
                  intensity={5}
                  className="rounded-2xl border border-[#BAE6FD] bg-gradient-to-br from-white/98 to-[#EFF7FF]/95 p-5 sm:p-6 shadow-[0_28px_72px_-20px_rgba(2,132,199,0.25),0_0_40px_-20px_rgba(56,189,248,0.28)] dark:border-[#D4D4D8]/20 dark:from-[#121216]/95 dark:to-[#050506]/98 dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9),0_0_50px_-20px_rgba(255,255,255,0.35)]"
                >
                  {/* Window Chrome */}
                  <div className="flex items-center justify-between border-b border-[#CFE4F7] pb-3.5 dark:border-[#27272A]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#BAE6FD] dark:bg-[#27272A]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] dark:bg-[#FFFFFF]/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#0284C7] dark:bg-[#FFFFFF]" />
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#0369A1] uppercase dark:border-[#27272A] dark:bg-[#0D0D10] dark:text-[#D4D4D8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-[#FFFFFF] animate-pulse" aria-hidden="true" />
                      Global HR · {current.label}
                    </span>
                  </div>

                  {/* Animated Staggered KPI Cards */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {current.kpis.map((kpi, idx) => (
                      <motion.div
                        key={`${current.id}-${kpi.label}`}
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -3, transition: { duration: 0.18 } }}
                        className="rounded-xl border border-[#CFE4F7] bg-white p-3 sm:p-3.5 shadow-sm transition-colors hover:border-[#0284C7] dark:border-[#27272A] dark:bg-[#0D0D10]/90 dark:shadow-none dark:hover:border-[#FFFFFF]/60"
                      >
                        <p className="text-[10px] sm:text-[11px] font-medium text-[#4A6580] dark:text-[#A1A1AA]">
                          {kpi.label}
                        </p>
                        <p className="mt-1 font-heading text-lg sm:text-2xl font-bold text-[#0C2340] dark:text-white tabular-nums">
                          <AnimatedKpiValue raw={kpi.value} />
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[10px] font-semibold text-[#0284C7] dark:bg-[#0EA5E9]/18 dark:text-[#7DD3FC]">
                          {kpi.delta}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Interactive Hover Bar Visualization */}
                  <div className="mt-5 rounded-xl border border-[#CFE4F7] bg-white/95 p-4 shadow-sm dark:border-[#27272A] dark:bg-[#0D0D10]/80 dark:shadow-none">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#0C2340] dark:text-white">
                        {current.label} Trend
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#0284C7] dark:text-white">
                        {hoveredBar !== null ? (
                          <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[#0369A1] dark:bg-[#FFFFFF]/20 dark:text-[#D4D4D8]">
                            Period {hoveredBar + 1}: {current.bars[hoveredBar]}%
                          </span>
                        ) : (
                          "Interactive Preview"
                        )}
                      </span>
                    </div>
                    <div className="flex h-32 items-end gap-2 sm:gap-3">
                      {current.bars.map((val, idx) => {
                        const isHovered = hoveredBar === idx;
                        return (
                          <div
                            key={`${current.id}-${idx}`}
                            onMouseEnter={() => setHoveredBar(idx)}
                            onMouseLeave={() => setHoveredBar(null)}
                            className="relative flex h-full flex-1 items-end cursor-pointer"
                          >
                            <motion.div
                              initial={{ height: "10%", opacity: 0.4 }}
                              animate={{
                                height: `${val}%`,
                                opacity: hoveredBar === null || isHovered ? 1 : 0.48,
                                scaleY: isHovered ? 1.05 : 1,
                              }}
                              transition={{
                                duration: 0.52,
                                delay: idx * 0.045,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              style={{ transformOrigin: "bottom" }}
                              className={`relative w-full overflow-hidden rounded-t-md shadow-[0_6px_16px_-6px_rgba(2,132,199,0.5)] ${
                                idx === current.bars.length - 1
                                  ? "bg-gradient-to-t from-[#0369A1] via-[#0EA5E9] to-[#F5B942] dark:from-[#0369A1] dark:via-[#38BDF8] dark:to-[#FDE68A]"
                                  : "bg-gradient-to-t from-[#0369A1] via-[#0284C7] to-[#38BDF8] dark:from-[#0C2340] dark:via-[#0284C7] dark:to-[#38BDF8]"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-x-0 top-0 h-[3px] bg-white/75 dark:bg-white"
                              />
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated Progress Summary Rows */}
                  <div className="mt-4 space-y-2">
                    {current.rows.map((row, idx) => (
                      <motion.div
                        key={`${current.id}-${row.name}`}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.16 + idx * 0.07 }}
                        whileHover={{ x: 3, transition: { duration: 0.15 } }}
                        className="rounded-lg border border-[#CFE4F7] bg-white px-3.5 py-2.5 text-xs transition-colors hover:border-[#0284C7]/60 dark:border-[#27272A]/80 dark:bg-[#121216]/75 dark:hover:border-[#FFFFFF]/45"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-semibold text-[#0C2340] dark:text-white">{row.name}</span>
                          <div className="flex items-center gap-3">
                            <span className="hidden sm:inline-block rounded-full bg-[#E0F2FE] border border-[#BAE6FD] px-2 py-0.5 text-[10px] font-semibold text-[#0369A1] dark:bg-[#18181B] dark:border-[#FFFFFF]/30 dark:text-[#D4D4D8]">
                              {row.status}
                            </span>
                            <span className="font-heading font-bold text-[#0284C7] dark:text-white tabular-nums">
                              {row.progress}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E0F2FE] dark:bg-[#232329]">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: row.progress }}
                            transition={{
                              duration: 0.65,
                              delay: 0.2 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#0284C7] dark:via-[#38BDF8] dark:to-[#F5B942]"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TiltCard3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
