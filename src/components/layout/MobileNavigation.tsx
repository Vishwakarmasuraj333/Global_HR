"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const MOBILE_GROUPS = [
  {
    id: "product",
    label: "Product",
    links: [
      { label: "Tour", href: "/tour" },
      { label: "Showcase", href: "/showcase" },
      { label: "Enterprise HRMS", href: "/hrms" },
      { label: "How to use", href: "/how-to-use" },
    ],
  },
  {
    id: "company",
    label: "Company",
    links: [
      { label: "Who we are", href: "/about-us" },
      { label: "Partner Program", href: "/partner" },
      { label: "Shop", href: "/shop" },
      { label: "Reach us", href: "/contact" },
    ],
  },
];

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("product");
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#BAE6FD] bg-white text-[#0C2340] hover:bg-[#E0F2FE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-white dark:hover:bg-[#133122] dark:focus-visible:ring-[#39FF88]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <div
            className="animate-fade-in fixed inset-0 z-50 bg-[#030705]/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="animate-drawer-in fixed right-0 top-0 z-50 flex h-dvh w-80 max-w-[86vw] flex-col overflow-hidden bg-gradient-to-b from-[#F4FAFF] via-[#EFF7FF] to-[#E2F1FF] shadow-2xl border-l border-[#CFE4F7] dark:from-[#06140D] dark:via-[#071D12] dark:to-[#030705] dark:border-[#1B3B2B]"
          >
            <SectionStarfield density="subtle" showGrid className="text-[#38BDF8] dark:text-[#39FF88] opacity-75" />
            <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#CFE4F7] px-5 py-4 dark:border-[#1B3B2B]">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-2"
                aria-label="Global HR Home"
              >
                <span className="hidden dark:inline-flex"><BrandLogo variant="dark" size="sm" /></span>
                <span className="inline-flex dark:hidden"><BrandLogo variant="light" size="sm" /></span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#4A6580] hover:bg-[#E0F2FE] hover:text-[#0C2340] transition-colors dark:text-[#A3B5AA] dark:hover:bg-[#133122] dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                  pathname === "/"
                    ? "bg-[#E0F2FE] text-[#0369A1] font-semibold border border-[#BAE6FD] dark:bg-[#00C875]/15 dark:text-[#39FF88] dark:border-[#00C875]/30"
                    : "text-[#0C2340] hover:bg-[#E0F2FE]/70 dark:text-[#E6F2EB] dark:hover:bg-[#0F261A]"
                )}
              >
                <span>Home</span>
                {pathname === "/" && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              </Link>

              <Link
                href="/pricing-plan"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                  pathname.startsWith("/pricing-plan")
                    ? "bg-[#E0F2FE] text-[#0369A1] font-semibold border border-[#BAE6FD] dark:bg-[#00C875]/15 dark:text-[#39FF88] dark:border-[#00C875]/30"
                    : "text-[#0C2340] hover:bg-[#E0F2FE]/70 dark:text-[#E6F2EB] dark:hover:bg-[#0F261A]"
                )}
              >
                <span>Pricing</span>
                {pathname.startsWith("/pricing-plan") && (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </Link>

              {/* Collapsible Dropdown Groups */}
              {MOBILE_GROUPS.map((group) => {
                const isExpanded = expanded === group.id;
                return (
                  <div
                    key={group.id}
                    className="rounded-xl border border-[#CFE4F7] bg-white/80 overflow-hidden dark:border-[#1B3B2B]/80 dark:bg-[#0A1B12]/50"
                  >
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : group.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0C2340] hover:bg-[#E0F2FE]/60 transition-colors dark:text-white dark:hover:bg-[#0F261A]"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-[#0284C7] dark:text-[#39FF88] transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <ul className="border-t border-[#CFE4F7] px-2 py-1.5 space-y-0.5 dark:border-[#1B3B2B]/60">
                        {group.links.map((link) => {
                          const active = pathname.startsWith(link.href);
                          return (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                  "block rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                                  active
                                    ? "bg-[#E0F2FE] text-[#0369A1] font-semibold dark:bg-[#00C875]/15 dark:text-[#39FF88]"
                                    : "text-[#4A6580] hover:bg-[#E0F2FE]/60 hover:text-[#0C2340] dark:text-[#A3B5AA] dark:hover:bg-[#0F261A] dark:hover:text-white"
                                )}
                              >
                                {link.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}

              <div className="mt-5 border-t border-[#CFE4F7] pt-4 dark:border-[#1B3B2B]">
                <div className="mb-4 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6580] dark:text-[#A3B5AA]">
                    Appearance
                  </span>
                  <ThemeToggle showLabel className="border-[#BAE6FD] bg-white text-[#0284C7] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-[#A7FFC9]" />
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0284C7] text-sm font-bold text-white hover:bg-[#0369A1] transition-colors shadow-[0_6px_20px_-6px_rgba(2,132,199,0.5)] dark:bg-[#00C875] dark:text-[#030705] dark:hover:bg-[#39FF88] dark:shadow-[0_0_24px_-6px_rgba(0,200,117,0.6)]"
                  >
                    Start Free Trial
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex h-11 w-full items-center justify-center rounded-full border border-[#0284C7] text-sm font-semibold text-[#0369A1] hover:bg-[#E0F2FE] transition-colors dark:border-[#00C875]/50 dark:text-[#A7FFC9] dark:hover:bg-[#0F261A]"
                  >
                    Web Login
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
