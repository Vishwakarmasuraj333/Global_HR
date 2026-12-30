"use client";

import Image from "next/image";
import {
  MapPin,
  BarChart3,
  TrendingUp,
  UserPlus,
  Clock,
  Users,
  ShieldCheck,
  Award,
  FileText,
  CalendarDays,
} from "lucide-react";

function MiniLogo() {
  return (
    <span className="inline-flex items-center">
      <Image
        src="/images/global-hr-logo-light.png"
        alt="Global HR"
        width={64}
        height={36}
        className="block dark:hidden h-3 w-auto object-contain"
      />
      <Image
        src="/images/global-hr-logo-dark.png"
        alt="Global HR"
        width={64}
        height={36}
        className="hidden dark:block h-3 w-auto object-contain"
      />
    </span>
  );
}

function OperationsScreen({ compact = false }: { compact?: boolean }) {
  const tiles = [
    { icon: MapPin, label: "Attendance", stat: "96.4%" },
    { icon: Award, label: "Performance", stat: "4.8/5" },
    { icon: TrendingUp, label: "Goals", stat: "89%" },
    { icon: UserPlus, label: "Recruitment", stat: "14 Open" },
    { icon: Clock, label: "Leave Mgmt", stat: "6 Req" },
    { icon: Users, label: "Directory", stat: "248" },
  ];

  return (
    <div className="relative h-full w-full bg-[#EFF7FF] text-[#0C2340] dark:bg-[#0D0D10] dark:text-white overflow-hidden flex flex-col">
      {/* Mini app header */}
      <div className="flex items-center justify-between border-b border-[#CFE4F7] bg-white px-2.5 py-1.5 dark:border-[#27272A] dark:bg-[#050506]">
        <MiniLogo />
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-5 rounded-full bg-[#0284C7]/60 dark:bg-[#38BDF8]/70" />
          <span className="h-1.5 w-5 rounded-full bg-[#38BDF8]/65 dark:bg-[#F5B942]/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]" />
        </div>
      </div>

      {/* Top mini analytics chart strip */}
      {!compact && (
        <div className="grid grid-cols-3 gap-1.5 px-2.5 py-2 bg-[#F4F9FF] border-b border-[#CFE4F7] dark:bg-[#0D0D10] dark:border-[#27272A]/70">
          <div className="rounded border border-[#CFE4F7] bg-white p-1.5 dark:border-[#27272A] dark:bg-[#121216]">
            <div className="flex items-end gap-0.5 h-5">
              {[45, 70, 55, 85, 62, 95].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#0284C7] to-[#38BDF8]"
                />
              ))}
            </div>
          </div>
          <div className="rounded border border-[#CFE4F7] bg-white p-1.5 dark:border-[#27272A] dark:bg-[#121216]">
            <div className="flex items-end gap-0.5 h-5">
              {[38, 52, 68, 74, 88, 92].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#0369A1] to-[#0EA5E9]"
                />
              ))}
            </div>
          </div>
          <div className="rounded border border-[#CFE4F7] bg-white p-1.5 dark:border-[#27272A] dark:bg-[#121216]">
            <div className="flex items-end gap-0.5 h-5">
              {[78, 66, 90, 74, 62, 86].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#D4A14A] to-[#F5B942]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Module tiles (Sky-Blue in Light Mode, Emerald in Dark Mode) */}
      <div
        className={`flex-1 bg-[#EBF5FF] dark:bg-[#050506]/95 p-2 grid ${
          compact ? "grid-cols-2 gap-1.5" : "grid-cols-3 gap-1.5"
        }`}
      >
        {tiles.slice(0, compact ? 4 : 6).map((tile, idx) => {
          const Icon = tile.icon;
          const accent = idx % 2 === 0;
          return (
            <div
              key={tile.label}
              className={`flex flex-col items-center justify-center rounded-md border p-1.5 ${
                accent
                  ? "border-[#BAE6FD] bg-gradient-to-br from-[#FFFFFF] to-[#E0F2FE] text-[#0C2340] dark:border-[#38BDF8]/35 dark:from-[#0E1B2D] dark:to-[#121216] dark:text-white"
                  : "border-[#7DD3FC]/60 bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] text-[#0C2340] dark:border-[#F5B942]/30 dark:from-[#1B1710] dark:to-[#0D0D10] dark:text-white"
              }`}
            >
              <Icon
                className={`${compact ? "h-3 w-3" : "h-3.5 w-3.5"} mb-0.5 text-[#0284C7] ${accent ? "dark:text-[#38BDF8]" : "dark:text-[#F5B942]"}`}
              />
              <span
                className={`${
                  compact ? "text-[5.5px]" : "text-[6.5px]"
                } font-semibold tracking-tight leading-none text-center text-[#0C2340] dark:text-white`}
              >
                {tile.label}
              </span>
              {!compact && (
                <span className="mt-0.5 text-[5px] font-semibold text-[#0284C7] dark:text-[#D4D4D8]">
                  {tile.stat}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AnalyticsScreen({ compact = false }: { compact?: boolean }) {
  const modules = [
    {
      icon: Users,
      label: "Headcount",
      value: "248",
      color: "bg-[#0284C7] text-white dark:bg-[#0EA5E9] dark:text-[#050506]",
    },
    {
      icon: BarChart3,
      label: "Reviews",
      value: "94%",
      color: "bg-[#38BDF8] text-[#0C2340] dark:bg-[#F5B942] dark:text-[#050506]",
    },
    {
      icon: CalendarDays,
      label: "Leave",
      value: "12",
      color: "bg-[#E0F2FE] text-[#0369A1] dark:bg-[#1E293B] dark:text-[#7DD3FC]",
    },
    {
      icon: FileText,
      label: "Policies",
      value: "36",
      color: "bg-[#0284C7] text-white dark:bg-[#38BDF8] dark:text-[#050506]",
    },
  ];

  return (
    <div className="relative h-full w-full bg-[#EFF7FF] text-[#0C2340] dark:bg-[#0D0D10] dark:text-white overflow-hidden flex flex-col">
      {/* Mini app top bar */}
      <div className="flex items-center justify-between border-b border-[#CFE4F7] bg-white px-2.5 py-1.5 dark:border-[#27272A] dark:bg-[#050506]">
        <MiniLogo />
        <div className="flex items-center gap-1">
          <ShieldCheck className="h-2.5 w-2.5 text-[#0284C7] dark:text-white" />
          <span className="text-[6px] font-semibold text-[#0369A1] dark:text-[#D4D4D8]">
            Enterprise HR
          </span>
        </div>
      </div>

      {/* Theme banner bar */}
      <div className="bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] border-b border-[#0284C7]/20 px-2.5 py-1.5 text-white flex items-center justify-between dark:from-[#18181B] dark:to-[#27272A] dark:border-white/15">
        <span className="text-[6.5px] font-semibold">
          Employee Insights &amp; Reports
        </span>
        <span className="rounded-full bg-white px-1.5 py-0.5 text-[4.8px] font-bold text-[#0284C7] dark:bg-[#FFFFFF] dark:text-[#050506]">
          LIVE
        </span>
      </div>

      {/* KPI cards */}
      <div
        className={`grid ${
          compact ? "grid-cols-2" : "grid-cols-4"
        } gap-1.5 p-2 bg-[#EBF5FF] dark:bg-[#050506]/70`}
      >
        {modules.slice(0, compact ? 2 : 4).map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded border border-[#CFE4F7] bg-white p-1.5 text-center dark:border-[#27272A] dark:bg-[#121216]"
            >
              <div
                className={`mx-auto mb-1 flex h-4 w-4 items-center justify-center rounded-full ${m.color}`}
              >
                <Icon className="h-2.5 w-2.5" />
              </div>
              <div className="text-[7px] font-bold text-[#0C2340] dark:text-white leading-none">
                {m.value}
              </div>
              <div className="text-[5px] text-[#4A6580] dark:text-[#A1A1AA] mt-0.5">
                {m.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress / reporting rows */}
      <div className="flex-1 px-2.5 py-2 space-y-2 bg-white dark:bg-[#0D0D10]">
        {["Talent Pipeline", "Annual Appraisals", "Compliance Docs"].map(
          (row, idx) => (
            <div key={row} className="space-y-0.5">
              <div className="flex items-center justify-between text-[5.5px] font-semibold text-[#4A6580] dark:text-[#A1A1AA]">
                <span>{row}</span>
                <span className="text-[#0284C7] dark:text-white">
                  {[88, 94, 100][idx]}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E0F2FE] dark:bg-[#232329] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#0EA5E9] dark:to-[#F5B942]"
                  style={{ width: `${[88, 94, 100][idx]}%` }}
                />
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

/**
 * Dual-theme multi-device mockup (desktop, laptop, smartphone):
 * - Light Mode: Crisp silver-white & soft sky-blue (#0284C7 / #38BDF8)
 * - Dark Mode: Cinematic deep emerald (#FFFFFF / #FFFFFF)
 */
export function DeviceMockup({ variant }: { variant: "orange" | "blue" }) {
  const Screen = variant === "orange" ? OperationsScreen : AnalyticsScreen;

  return (
    <div
      className="relative mx-auto w-full max-w-[520px] pt-2 pb-5 select-none"
      aria-label={
        variant === "orange"
          ? "Global HR operations dashboard shown on desktop, laptop, and mobile devices"
          : "Global HR analytics and reporting dashboard shown on desktop, laptop, and mobile devices"
      }
    >
      {/* Ambient theme glow halo behind devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-6 bottom-6 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_35%_50%,rgba(14,165,233,0.22)_0%,rgba(245,185,66,0.10)_52%,transparent_72%)] blur-2xl"
      />

      {/* Desktop Display Frame */}
      <div className="relative mx-auto w-[86%] sm:w-[82%] transition-transform duration-500 hover:scale-[1.015]">
        <div className="rounded-t-2xl border-[7px] border-[#CBD5E1] bg-[#CBD5E1] shadow-[0_26px_64px_-18px_rgba(2,132,199,0.28),0_0_0_1px_rgba(186,230,253,0.75)] dark:border-[#18181B] dark:bg-[#18181B] dark:shadow-[0_28px_70px_-16px_rgba(0,0,0,0.85),0_0_0_1px_rgba(212,212,216,0.16)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EFF7FF] dark:bg-[#050506]">
            <Screen />
            <div className="device-screen-glare pointer-events-none absolute inset-0" />
          </div>
        </div>
        {/* Anodized chin */}
        <div className="flex h-6 items-center justify-center rounded-b-2xl bg-gradient-to-b from-[#E8F3FC] to-[#CFE4F7] border-x border-b border-[#BAE6FD] shadow-md dark:from-[#27272A] dark:to-[#121216] dark:border-[#D4D4D8]/15 dark:shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]/80 shadow-[0_0_8px_rgba(2,132,199,0.6)] dark:bg-white/70 dark:shadow-[0_0_8px_rgba(255,255,255,0.38)]" />
        </div>
        {/* Stand */}
        <div className="mx-auto h-6 w-16 bg-gradient-to-b from-[#CFE4F7] via-[#E8F3FC] to-[#B6D9F4] dark:from-[#18181B] dark:via-[#27272A] dark:to-[#0D0D10]" />
        <div className="mx-auto h-2 w-28 rounded-t-md bg-gradient-to-r from-[#CFE4F7] via-[#EFF7FF] to-[#CFE4F7] shadow dark:from-[#121216] dark:via-[#27272A] dark:to-[#121216]" />
      </div>

      {/* Laptop overlapping bottom-right */}
      <div className="absolute bottom-0 right-0 w-[52%] sm:w-[49%] z-10 transition-transform duration-500 hover:-translate-y-1">
        <div className="rounded-t-xl border-[5px] border-[#CBD5E1] bg-[#CBD5E1] shadow-[0_20px_48px_-14px_rgba(2,132,199,0.32),0_0_0_1px_rgba(186,230,253,0.75)] dark:border-[#121216] dark:bg-[#121216] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.2)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EFF7FF] dark:bg-[#050506]">
            <Screen />
            <div className="device-screen-glare pointer-events-none absolute inset-0" />
          </div>
        </div>
        <div className="relative -mx-[6%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#E8F3FC] to-[#B6D9F4] border-x border-b border-[#BAE6FD] shadow-md dark:from-[#27272A] dark:to-[#0E0E12] dark:border-[#D4D4D8]/15">
          <div className="mx-auto h-1 w-10 rounded-b bg-[#0284C7]/35 dark:bg-white/30" />
        </div>
      </div>

      {/* Smartphone overlapping bottom-left */}
      <div className="absolute bottom-0 left-1 sm:left-3 w-[19%] sm:w-[17.5%] z-20 transition-transform duration-500 hover:-translate-y-1.5">
        <div className="rounded-[15px] border-[4px] border-[#CBD5E1] bg-[#CBD5E1] shadow-[0_18px_42px_-12px_rgba(2,132,199,0.35),0_0_0_1px_rgba(186,230,253,0.75)] dark:border-[#101014] dark:bg-[#101014] dark:shadow-[0_18px_45px_-10px_rgba(0,0,0,0.95),0_0_0_1px_rgba(212,212,216,0.22)]">
          <div className="mx-auto mb-1 h-0.5 w-5 rounded-full bg-[#38BDF8]/60 dark:bg-[#27272A]" />
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[5px] bg-[#EFF7FF] dark:bg-[#050506]">
            <Screen compact />
            <div className="device-screen-glare pointer-events-none absolute inset-0" />
          </div>
          <div className="mx-auto mt-1 h-2 w-2 rounded-full border border-[#38BDF8]/80 dark:border-white/60" />
        </div>
      </div>
    </div>
  );
}
