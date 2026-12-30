"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { PageScrollProgress } from "@/components/layout/PageScrollProgress";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { BrandLogo } from "@/components/brand/BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tour", href: "/tour" },
  { label: "Showcase", href: "/showcase" },
  { label: "Pricing", href: "/pricing-plan" },
  { label: "Who we are", href: "/about-us" },
  { label: "Reach us", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="animate-header-in sticky top-0 z-40 w-full bg-[#F0F7FF]/95 border-b border-[#CFE4F7] shadow-[0_4px_24px_rgba(2,132,199,0.08)] backdrop-blur-xl transition-colors duration-300 dark:bg-[#050506]/90 dark:border-[#27272A]/80 dark:shadow-[0_6px_30px_rgba(0,0,0,0.45)]">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Global HR Dual-Theme Vector Logo */}
        <Link
          href="/"
          className="group flex items-center shrink-0 focus-visible:outline-offset-4"
          aria-label="Global HR Home"
        >
          <span className="hidden dark:inline-flex">
            <BrandLogo variant="dark" size="md" />
          </span>
          <span className="inline-flex dark:hidden">
            <BrandLogo variant="light" size="md" />
          </span>
        </Link>

        {/* Flat Desktop Navigation (No Dropdowns) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                data-active={isActive ? "true" : "false"}
                className={cn(
                  "nav-link-animated inline-flex h-9 items-center px-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-white rounded-md",
                  isActive
                    ? "text-[#0284C7] font-semibold dark:text-white"
                    : "text-[#0C2340]/85 hover:text-[#0284C7] dark:text-[#D4D4D8] dark:hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Action Cluster */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <ThemeToggle className="border-[#BAE6FD] bg-white text-[#0284C7] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#D4D4D8] dark:hover:border-white/60 dark:hover:bg-[#232329] dark:hover:text-white" />

          <Link
            href="/login"
            className={cn(
              "inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-semibold transition-all duration-200 whitespace-nowrap",
              pathname.startsWith("/login")
                ? "border-[#0284C7] bg-[#E0F2FE] text-[#0369A1] dark:border-white dark:bg-white/15 dark:text-white"
                : "border-[#BAE6FD] bg-white text-[#0C2340] shadow-sm hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:border-[#27272A] dark:bg-[#0D0D10] dark:text-[#F4F4F5] dark:hover:border-white/60 dark:hover:text-white"
            )}
          >
            Web Login
          </Link>

          <Link
            href="/register"
            className="btn-cinematic-pill group h-9 bg-[#0284C7] pl-4 pr-1.5 text-[13px] font-bold text-white shadow-[0_6px_20px_-6px_rgba(2,132,199,0.55)] hover:bg-[#0369A1] dark:bg-gradient-to-r dark:from-[#0EA5E9] dark:to-[#38BDF8] dark:text-[#04101E] dark:shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)] dark:hover:brightness-110 whitespace-nowrap"
          >
            <span>Free Trial</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050811] dark:text-[#38BDF8]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="border-[#BAE6FD] bg-white text-[#0284C7] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#D4D4D8] dark:hover:border-white/60 dark:hover:bg-[#232329] dark:hover:text-white" />
          <MobileNavigation />
        </div>
      </div>
      <PageScrollProgress />
    </header>
  );
}
