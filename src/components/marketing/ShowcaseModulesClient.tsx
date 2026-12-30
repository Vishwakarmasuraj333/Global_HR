"use client";

import * as React from "react";
import Link from "next/link";
import {
  PieChart,
  Users,
  Clock,
  FileClock,
  CalendarX,
  AlarmClockOff,
  LogOut,
  ClipboardCheck,
  BrainCircuit,
  Settings,
  Award,
  Gauge,
  UserPlus,
  Timer,
  Navigation,
  TabletSmartphone,
  Palmtree,
  CalendarRange,
  FileText,
  LifeBuoy,
  Megaphone,
  Mail,
  ListChecks,
  Wrench,
  Handshake,
  Landmark,
  Wallet,
  CreditCard,
  Building2,
  CircleDollarSign,
  Boxes,
  MapPin,
  Contact,
  Network,
  CalendarClock,
  AlertTriangle,
  SlidersHorizontal,
  Share2,
  ShieldCheck,
  Lock,
  Search,
  X,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_MODULES,
  type ShowcaseCategory,
  type ShowcaseIconName,
  type ShowcaseModule,
} from "@/config/showcase-modules";

const ICON_MAP: Record<ShowcaseIconName, LucideIcon> = {
  PieChart,
  Users,
  Clock,
  FileClock,
  CalendarX,
  AlarmClockOff,
  LogOut,
  ClipboardCheck,
  BrainCircuit,
  Settings,
  Award,
  Gauge,
  UserPlus,
  Timer,
  Navigation,
  TabletSmartphone,
  Palmtree,
  CalendarRange,
  FileText,
  LifeBuoy,
  Megaphone,
  Mail,
  ListChecks,
  Wrench,
  Handshake,
  Landmark,
  Wallet,
  CreditCard,
  Building2,
  CircleDollarSign,
  Boxes,
  MapPin,
  Contact,
  Network,
  CalendarClock,
  AlertTriangle,
  SlidersHorizontal,
  Share2,
  ShieldCheck,
  Lock,
};

const CATEGORY_LABELS: Record<Exclude<ShowcaseCategory, "all">, string> = {
  core: "Core HR & People",
  time: "Time & Attendance",
  talent: "Talent & Performance",
  operations: "Comms & Operations",
  finance: "Finance & Billing",
  admin: "Admin & Security",
};

export function ShowcaseModulesClient() {
  const [activeCategory, setActiveCategory] =
    React.useState<ShowcaseCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<ShowcaseModule | null>(null);

  const counts = React.useMemo(() => {
    const map: Record<ShowcaseCategory, number> = {
      all: SHOWCASE_MODULES.length,
      core: 0,
      time: 0,
      talent: 0,
      operations: 0,
      finance: 0,
      admin: 0,
    };
    for (const mod of SHOWCASE_MODULES) {
      map[mod.category] += 1;
    }
    return map;
  }, []);

  const filteredModules = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SHOWCASE_MODULES.filter((mod) => {
      const matchesCat =
        activeCategory === "all" || mod.category === activeCategory;
      if (!matchesCat) return false;
      if (!normalized) return true;
      return (
        mod.name.toLowerCase().includes(normalized) ||
        mod.summary.toLowerCase().includes(normalized) ||
        CATEGORY_LABELS[mod.category].toLowerCase().includes(normalized)
      );
    });
  }, [activeCategory, query]);

  const clearFilters = () => {
    setActiveCategory("all");
    setQuery("");
  };

  const SelectedIcon = selected ? ICON_MAP[selected.icon] : null;

  return (
    <div>
      {/* Filter & Search Toolbar */}
      <div className="mb-8 sm:mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-card">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules (e.g. Leave, Recruitment, Bank)..."
              aria-label="Search Global HR modules"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 text-sm text-brand-charcoal placeholder:text-slate-400 transition-colors focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <p
            className="text-xs sm:text-sm font-medium text-slate-500 shrink-0"
            aria-live="polite"
          >
            Showing{" "}
            <span className="font-semibold text-brand-charcoal">
              {filteredModules.length}
            </span>{" "}
            of {SHOWCASE_MODULES.length} modules
          </p>
        </div>

        {/* Category Filter Pills (scrollable on narrow mobile, wrapped on desktop) */}
        <div
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Filter modules by category"
        >
          {SHOWCASE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-150 ${isActive
                    ? "bg-[#0284C7] text-white shadow-sm dark:bg-[#FFFFFF] dark:text-[#050506]"
                    : "border border-[#CFE4F7] bg-[#F0F7FF] text-[#4A6580] hover:border-[#0284C7] hover:text-[#0C2340] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#A1A1AA] dark:hover:border-[#FFFFFF]/50 dark:hover:text-white"
                  }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none font-bold ${isActive
                      ? "bg-white/25 text-white dark:bg-[#050506]/20 dark:text-[#050506]"
                      : "bg-white text-[#0284C7] dark:bg-[#0D0D10] dark:text-[#D4D4D8]"
                    }`}
                >
                  {counts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 40-Module Tile Grid */}
      {filteredModules.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CFE4F7] bg-white px-6 py-14 text-center dark:border-[#27272A] dark:bg-[#121216]">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7] dark:bg-[#18181B] dark:text-[#A1A1AA]">
            <Search className="h-5 w-5" />
          </div>
          <h3 className="font-heading text-base font-bold text-[#0C2340] dark:text-white">
            No matching modules found
          </h3>
          <p className="mt-1.5 text-sm text-[#4A6580] dark:text-[#A1A1AA] max-w-md mx-auto">
            Try searching with a different keyword or switch back to all
            categories to explore the complete Global HR suite.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#0284C7] px-5 text-sm font-bold text-white hover:bg-[#0369A1] dark:bg-white dark:text-[#050506] dark:hover:bg-[#E4E4E7] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {filteredModules.map((mod) => {
            const Icon = ICON_MAP[mod.icon];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelected(mod)}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#CFE4F7] bg-white text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0284C7] hover:shadow-[0_18px_36px_-10px_rgba(2,132,199,0.28)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 dark:border-[#27272A] dark:bg-[#121216] dark:hover:border-[#FFFFFF]/70 dark:hover:shadow-[0_18px_36px_-10px_rgba(255,255,255,0.38)] dark:focus-visible:ring-[#FFFFFF] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                aria-label={`View details for ${mod.name}`}
              >
                {/* Signature Global HR Dual-Theme Module Tile (Sky-Blue in Light, Monochrome Black & White in Dark) */}
                <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0C2340] via-[#0369A1] to-[#0284C7] dark:from-[#091220] dark:via-[#0F2440] dark:to-[#0A0F1A] p-4 sm:p-5">
                  {/* Subtle radial top-left sheen */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.28),transparent_62%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),rgba(245,185,66,0.08)_50%,transparent_72%)]"
                    aria-hidden="true"
                  />
                  {/* Glossy hover sweep animation */}
                  <div
                    className="tile-shimmer pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />
                  {/* Bold icon pop container */}
                  <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-[#7DD3FC]/45 backdrop-blur-[1px] transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-white/25 group-hover:ring-white/75 group-hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.7)] dark:bg-[#0EA5E9]/15 dark:ring-[#38BDF8]/35 dark:group-hover:bg-[#0EA5E9]/25 dark:group-hover:ring-[#F5B942]/65 dark:group-hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]">
                    <Icon
                      className="h-8 w-8 sm:h-9 sm:w-9 text-[#E0F2FE] dark:text-[#BAE6FD] drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Subtle hover badge */}
                  <span className="pointer-events-none absolute right-2.5 top-2.5 hidden rounded-full bg-[#0C2340]/65 border border-[#7DD3FC]/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#E0F2FE] backdrop-blur-sm transition-all duration-200 dark:bg-[#050506]/60 dark:border-[#FFFFFF]/30 dark:text-[#D4D4D8] sm:inline-block sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    Explore
                  </span>
                </div>

                {/* Label Bar */}
                <div className="flex min-h-[48px] sm:min-h-[52px] w-full items-center justify-between gap-2 bg-[#F0F7FF] border-t border-[#CFE4F7] px-3 py-2.5 sm:px-3.5 transition-colors duration-300 group-hover:bg-[#E0F2FE] dark:bg-[#050506] dark:border-[#27272A] dark:group-hover:bg-[#18181B]">
                  <span className="text-[12px] sm:text-[13px] font-semibold leading-snug text-[#0C2340] dark:text-white line-clamp-2">
                    {mod.name}
                  </span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0284C7]/60 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0284C7] dark:text-white/45 dark:group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Module Detail Modal */}
      <Modal
        open={Boolean(selected)}
        title={selected?.name ?? "Module Details"}
        onClose={() => setSelected(null)}
      >
        {selected && SelectedIcon && (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0C2340] via-[#0369A1] to-[#0284C7] text-[#E0F2FE] shadow-md ring-1 ring-[#38BDF8]/30">
                <SelectedIcon className="h-7 w-7" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-brand-blue-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">
                  {CATEGORY_LABELS[selected.category]}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {selected.summary}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Key Capabilities
              </p>
              <ul className="space-y-2.5">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-brand-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end pt-1">
              <Link
                href="/tour"
                onClick={() => setSelected(null)}
                className="inline-flex h-10 items-center justify-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-brand-charcoal hover:bg-slate-50 transition-colors"
              >
                Take a Tour
              </Link>
              <Link
                href="/register"
                onClick={() => setSelected(null)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-brand-dark px-5 text-sm font-semibold text-white hover:bg-brand-dark-hover transition-colors"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
