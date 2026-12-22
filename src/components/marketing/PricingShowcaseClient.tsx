"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  Minus,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Headphones,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  PRICING_TIERS,
  PRICING_MATRIX_ROWS,
  type PricingFeatureGroup,
  type PricingTier,
} from "@/config/pricing-plans";

const MATRIX_GROUPS: Array<"All" | PricingFeatureGroup> = [
  "All",
  "Core Platform",
  "Attendance & Time",
  "Talent & Operations",
  "Finance & Enterprise",
  "Reporting & Security",
];

function formatGbp(amount: number): string {
  return `£${amount.toFixed(2)}`;
}

function MatrixCell({
  value,
  highlighted,
}: {
  value: boolean | string;
  highlighted?: boolean;
}) {
  if (value === true) {
    return (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
          highlighted
            ? "bg-[#0284C7] text-white dark:bg-[#00C875] dark:text-[#030705]"
            : "bg-[#E0F2FE] text-[#0284C7] dark:bg-[#062B18] dark:text-[#39FF88]"
        }`}
        aria-label="Included"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span
        className="inline-flex items-center justify-center text-[#94B4CC] dark:text-[#2D4A3A]"
        aria-label="Not included"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
        highlighted
          ? "bg-[#0284C7] text-white dark:bg-[#00C875] dark:text-[#030705]"
          : "bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0F261A] dark:text-[#A7FFC9]"
      }`}
    >
      {value}
    </span>
  );
}

export function PricingShowcaseClient() {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("monthly");
  const [expandedCards, setExpandedCards] = React.useState<Record<string, boolean>>({});
  const [activeGroup, setActiveGroup] = React.useState<"All" | PricingFeatureGroup>("All");

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const anyCollapsed = PRICING_TIERS.some((t) => !expandedCards[t.id]);
    const next: Record<string, boolean> = {};
    for (const tier of PRICING_TIERS) next[tier.id] = anyCollapsed;
    setExpandedCards(next);
  };

  const filteredRows = React.useMemo(
    () =>
      activeGroup === "All"
        ? PRICING_MATRIX_ROWS
        : PRICING_MATRIX_ROWS.filter((r) => r.group === activeGroup),
    [activeGroup]
  );

  const anyExpanded = PRICING_TIERS.some((t) => expandedCards[t.id]);

  return (
    <div>
      {/* Billing Toggle */}
      <div className="mb-10 flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-white/95 p-1 shadow-sm dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
            className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
              billing === "monthly"
                ? "bg-[#0284C7] text-white shadow-sm dark:bg-[#00C875] dark:text-[#030705]"
                : "text-[#4A6580] hover:text-[#0C2340] dark:text-[#A3B5AA] dark:hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            aria-pressed={billing === "yearly"}
            className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
              billing === "yearly"
                ? "bg-[#0284C7] text-white shadow-sm dark:bg-[#00C875] dark:text-[#030705]"
                : "text-[#4A6580] hover:text-[#0C2340] dark:text-[#A3B5AA] dark:hover:text-white"
            }`}
          >
            Yearly (12×)
          </button>
        </div>
        <p className="text-xs text-[#4A6580] dark:text-[#A3B5AA] text-center">
          {billing === "monthly"
            ? "Transparent per-user monthly rates in GBP. Cancel or adjust modules anytime."
            : "Annualised totals shown for budgeting convenience (12 × monthly per-user rate)."}
        </p>
      </div>

      {/* 5-Tier Responsive Pricing Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 items-stretch">
        {PRICING_TIERS.map((tier: PricingTier) => {
          const isFeatured = Boolean(tier.highlighted);
          const isExpanded = Boolean(expandedCards[tier.id]);
          const shownFeatures = isExpanded ? tier.features : tier.highlights;
          const displayPrice =
            tier.monthlyPriceGbp === 0
              ? "FREE"
              : billing === "monthly"
                ? formatGbp(tier.monthlyPriceGbp)
                : formatGbp(tier.monthlyPriceGbp * 12);
          const displayUnit =
            tier.monthlyPriceGbp === 0
              ? tier.priceUnit
              : billing === "monthly"
                ? "/user/month"
                : "/user/year";

          return (
            <article
              key={tier.id}
              className={`relative flex flex-col rounded-2xl border p-5 transition-all duration-200 ${
                isFeatured
                  ? "border-[#0284C7] bg-gradient-to-b from-[#0C2340] via-[#0369A1] to-[#0284C7] text-white shadow-[0_24px_60px_-16px_rgba(2,132,199,0.45)] ring-2 ring-[#38BDF8]/50 xl:-my-3 xl:py-8 hover:-translate-y-1 dark:border-[#39FF88]/60 dark:from-[#030705] dark:via-[#062B18] dark:to-[#0A3D22] dark:ring-[#00C875]/40 dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.9),0_0_38px_-14px_rgba(0,200,117,0.45)]"
                  : "border-[#CFE4F7] bg-white/95 text-[#0C2340] shadow-[0_10px_30px_-14px_rgba(2,132,199,0.16)] backdrop-blur-sm hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_18px_42px_-14px_rgba(2,132,199,0.28)] dark:border-[#1B3B2B] dark:bg-[#0A1B12]/95 dark:text-white dark:hover:border-[#39FF88]/60"
              }`}
            >
              {tier.badge && (
                <span
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide shadow ${
                    isFeatured
                      ? "bg-[#38BDF8] text-[#0C2340] dark:bg-[#39FF88] dark:text-[#030705]"
                      : "bg-[#0284C7] text-white dark:bg-[#00C875] dark:text-[#030705]"
                  }`}
                >
                  {isFeatured && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                  {tier.badge}
                </span>
              )}

              {/* Header */}
              <div className="text-center pt-1">
                <h3
                  className={`font-heading text-xl font-bold ${
                    isFeatured ? "text-white" : "text-[#0C2340] dark:text-white"
                  }`}
                >
                  {tier.name}
                </h3>

                <div className="mt-3 flex flex-col items-center justify-center">
                  <span
                    className={`font-heading text-3xl font-extrabold tracking-tight ${
                      isFeatured ? "text-white" : "text-[#0284C7] dark:text-[#39FF88]"
                    }`}
                  >
                    {displayPrice}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] font-medium ${
                      isFeatured ? "text-sky-100" : "text-[#4A6580] dark:text-[#A3B5AA]"
                    }`}
                  >
                    {displayUnit}
                  </span>
                </div>

                <div
                  className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                    isFeatured
                      ? "bg-white/15 text-sky-50 dark:text-[#A7FFC9]"
                      : "bg-[#E0F2FE] text-[#0369A1] dark:bg-[#062B18] dark:text-[#A7FFC9]"
                  }`}
                >
                  <Headphones className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{tier.supportSummary}</span>
                </div>
              </div>

              {/* Description */}
              <p
                className={`mt-4 border-y py-3.5 text-[12px] leading-relaxed text-center ${
                  isFeatured
                    ? "border-white/20 text-white/90"
                    : "border-[#E0F2FE] text-[#4A6580] dark:border-[#1B3B2B] dark:text-[#A3B5AA]"
                }`}
              >
                {tier.description}
              </p>

              {/* CTA */}
              <div className="mt-4">
                <Link
                  href={tier.ctaHref}
                  className={`inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold transition-all duration-150 ${
                    isFeatured
                      ? "!bg-white !text-[#0284C7] hover:!bg-[#E0F2FE] shadow-md dark:!bg-[#00C875] dark:!text-[#030705] dark:hover:!bg-[#39FF88] dark:shadow-[0_0_24px_-6px_rgba(0,200,117,0.65)]"
                      : "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-[0_6px_18px_-6px_rgba(2,132,199,0.5)] dark:bg-[#062B18] dark:border dark:border-[#00C875]/40 dark:text-[#A7FFC9] dark:hover:bg-[#00C875] dark:hover:text-[#030705]"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Features List */}
              <ul className="mt-5 flex-1 space-y-2 text-[12px] leading-snug">
                {shownFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isFeatured ? "text-[#7DD3FC] dark:text-[#39FF88]" : "text-[#0284C7] dark:text-[#00C875]"
                      }`}
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    <span className={isFeatured ? "text-white/95" : "text-[#1E3A5F] dark:text-[#E6F2EB]"}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Expand / Collapse */}
              <button
                type="button"
                onClick={() => toggleCard(tier.id)}
                aria-expanded={isExpanded}
                className={`mt-4 inline-flex w-full items-center justify-center gap-1 rounded-lg border py-2 text-[11px] font-semibold transition-colors ${
                  isFeatured
                    ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                    : "border-[#CFE4F7] bg-[#F4F9FF] text-[#0369A1] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#06140D] dark:text-[#A7FFC9] dark:hover:bg-[#0F261A]"
                }`}
              >
                {isExpanded ? (
                  <>
                    Show highlights <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    All {tier.features.length} features <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>

      {/* Expand/Collapse All Helper */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={expandAll}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0C2340] dark:text-[#39FF88] dark:hover:text-white transition-colors"
        >
          {anyExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" /> Collapse all feature lists
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" /> Expand all feature lists side-by-side
            </>
          )}
        </button>
      </div>

      {/* Transparent Billing Callout */}
      <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-xl border border-[#BAE6FD] bg-[#E0F2FE]/70 p-4 text-xs sm:text-sm text-[#0C2340] dark:border-[#00C875]/35 dark:bg-[#062B18]/60 dark:text-[#E6F2EB]">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7] dark:text-[#39FF88]"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <strong>Transparent pricing &amp; free evaluation:</strong> Global HR
          charges only for the functional modules you use and the staff you
          employ. Start with a <strong>free trial</strong> (no credit card
          required) so you can be confident in the platform before committing to
          a paid subscription.
        </p>
      </div>

      {/* Full Interactive Comparison Matrix */}
      <div id="compare-plans" className="mt-16 sm:mt-20 scroll-mt-24">
        <div className="mx-auto max-w-2xl text-center mb-8">
          <span className="inline-block rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-1 text-xs font-semibold text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18] dark:text-[#A7FFC9]">
            Side-by-Side Breakdown
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-[#0C2340] dark:text-white">
            Compare All 5 Packages
          </h2>
          <p className="mt-2 text-sm text-[#4A6580] dark:text-[#A3B5AA]">
            Filter by category to quickly see which package matches your
            organisation&apos;s workflows.
          </p>
        </div>

        {/* Group Filter Pills */}
        <div
          className="mb-5 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Filter comparison matrix by module group"
        >
          {MATRIX_GROUPS.map((group) => {
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(group)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#0284C7] text-white shadow-sm dark:bg-[#00C875] dark:text-[#030705]"
                    : "border border-[#CFE4F7] bg-white text-[#4A6580] hover:border-[#0284C7] hover:text-[#0C2340] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-[#A3B5AA] dark:hover:border-[#39FF88]/60 dark:hover:text-white"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Scrollable Responsive Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#CFE4F7] bg-white shadow-[0_14px_38px_-16px_rgba(2,132,199,0.2)] dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#CFE4F7] bg-[#F0F7FF] dark:border-[#1B3B2B] dark:bg-[#06140D]">
                <th className="sticky left-0 z-10 bg-[#F0F7FF] px-4 py-4 font-heading text-xs font-bold uppercase tracking-wide text-[#0C2340] dark:bg-[#06140D] dark:text-[#A7FFC9] sm:px-5 shadow-[1px_0_0_0_#CFE4F7] dark:shadow-[1px_0_0_0_#1B3B2B]">
                  Module / Capability
                </th>
                {PRICING_TIERS.map((tier) => (
                  <th
                    key={tier.id}
                    className={`px-3 py-4 text-center ${
                      tier.highlighted
                        ? "bg-[#0284C7] text-white dark:bg-[#062B18] dark:text-[#39FF88]"
                        : "text-[#0C2340] dark:text-white"
                    }`}
                  >
                    <div className="font-heading text-sm font-bold">
                      {tier.name}
                    </div>
                    <div
                      className={`mt-0.5 text-[11px] font-medium ${
                        tier.highlighted ? "text-sky-100 dark:text-[#A7FFC9]" : "text-[#4A6580] dark:text-[#A3B5AA]"
                      }`}
                    >
                      {tier.priceLabel}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F2FF] dark:divide-[#1B3B2B]/70">
              {filteredRows.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-[#F0F7FF]/80 dark:hover:bg-[#0F261A] transition-colors"
                >
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 font-medium text-[#0C2340] dark:bg-[#0A1B12] dark:text-[#E6F2EB] sm:px-5 shadow-[1px_0_0_0_#E6F2FF] dark:shadow-[1px_0_0_0_#1B3B2B]">
                    <div>{row.feature}</div>
                    <div className="text-[10.5px] font-normal text-[#4A6580] dark:text-[#7D9A89]">
                      {row.group}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <MatrixCell value={row.essential} />
                  </td>
                  <td className="px-3 py-3 text-center">
                    <MatrixCell value={row.standard} />
                  </td>
                  <td className="px-3 py-3 text-center">
                    <MatrixCell value={row.professional} />
                  </td>
                  <td className="bg-[#E0F2FE]/45 dark:bg-[#062B18]/45 px-3 py-3 text-center">
                    <MatrixCell value={row.enterprise} highlighted />
                  </td>
                  <td className="px-3 py-3 text-center">
                    <MatrixCell value={row.custom} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
