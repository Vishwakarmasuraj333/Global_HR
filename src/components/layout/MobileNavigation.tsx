"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const MOBILE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tour", href: "/tour" },
  { label: "Showcase", href: "/showcase" },
  { label: "Pricing", href: "/pricing-plan" },
  { label: "Who we are", href: "/about-us" },
  { label: "Reach us", href: "/contact" },
];

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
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
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#BAE6FD] bg-white text-[#0C2340] hover:bg-[#E0F2FE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:border-[#27272A] dark:bg-[#121216] dark:text-white dark:hover:bg-[#232329] dark:focus-visible:ring-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <div
            className="animate-fade-in fixed inset-0 z-50 bg-[#050506]/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="animate-drawer-in fixed right-0 top-0 z-50 flex h-dvh w-80 max-w-[88vw] flex-col overflow-hidden bg-gradient-to-b from-[#F4FAFF] via-[#EFF7FF] to-[#E2F1FF] shadow-2xl border-l border-[#CFE4F7] dark:from-[#0D0D10] dark:via-[#111115] dark:to-[#050506] dark:border-[#27272A]"
          >
            <SectionStarfield density="subtle" showGrid className="text-[#38BDF8] dark:text-white opacity-55" />
            <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#CFE4F7] px-5 py-4 dark:border-[#27272A]">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-2"
                aria-label="Global HR Home"
              >
                <span className="hidden dark:inline-flex">
                  <BrandLogo variant="dark" size="sm" />
                </span>
                <span className="inline-flex dark:hidden">
                  <BrandLogo variant="light" size="sm" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#4A6580] hover:bg-[#E0F2FE] hover:text-[#0C2340] transition-colors dark:text-[#A1A1AA] dark:hover:bg-[#232329] dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
              {MOBILE_LINKS.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#E0F2FE] text-[#0369A1] font-semibold border border-[#BAE6FD] dark:bg-white/15 dark:text-white dark:border-white/30"
                        : "text-[#0C2340] hover:bg-[#E0F2FE]/70 dark:text-[#F4F4F5] dark:hover:bg-[#18181C]"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </Link>
                );
              })}

              <div className="mt-5 border-t border-[#CFE4F7] pt-4 dark:border-[#27272A]">
                <div className="mb-4 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6580] dark:text-[#A1A1AA]">
                    Appearance
                  </span>
                  <ThemeToggle
                    showLabel
                    className="border-[#BAE6FD] bg-white text-[#0284C7] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#D4D4D8]"
                  />
                </div>

                <div className="space-y-2.5">
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="btn-cinematic-pill group flex h-11 w-full items-center justify-center rounded-full bg-[#0284C7] pl-5 pr-2 text-sm font-bold text-white hover:bg-[#0369A1] transition-all shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] dark:bg-[#FFFFFF] dark:text-[#050506] dark:hover:bg-[#E4E4E7] dark:shadow-[0_0_24px_-6px_rgba(255,255,255,0.28)]"
                  >
                    <span className="flex-1 text-center">Start Free Trial</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050506] dark:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex h-11 w-full items-center justify-center rounded-full border border-[#BAE6FD] bg-white text-sm font-semibold text-[#0C2340] shadow-sm hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] transition-colors dark:border-[#27272A] dark:bg-[#0D0D10]/80 dark:text-white dark:hover:border-white/60 dark:hover:bg-[#18181C]"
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
