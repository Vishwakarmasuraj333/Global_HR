"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronDown,
  Compass,
  Handshake,
  LayoutGrid,
  Mail,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { PageScrollProgress } from "@/components/layout/PageScrollProgress";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface DropdownItem {
  label: string;
  href: string;
  description: string;
  image: string;
  imagePos?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRODUCT_MENU: DropdownItem[] = [
  {
    label: "Platform Tour",
    href: "/tour",
    description: "Interactive walkthrough of core HR workflows",
    image: "/images/tour-hero.jpg",
    imagePos: "object-[72%_45%]",
    icon: Compass,
  },
  {
    label: "Module Showcase",
    href: "/showcase",
    description: "Explore all 40 integrated HR modules",
    image: "/images/showcase-hero.jpg",
    imagePos: "object-[50%_38%]",
    icon: LayoutGrid,
  },
  {
    label: "Enterprise HRMS",
    href: "/hrms",
    description: "Launch live multi-tenant HR workspace",
    image: "/images/powerful-bg.jpg",
    imagePos: "object-center",
    icon: ShieldCheck,
  },
  {
    label: "How to Use",
    href: "/how-to-use",
    description: "Quick guides for onboarding your team",
    image: "/images/at-a-glance-puzzle.jpg",
    imagePos: "object-center",
    icon: BookOpen,
  },
];

const COMPANY_MENU: DropdownItem[] = [
  {
    label: "Who We Are",
    href: "/about-us",
    description: "Our mission and 6 Global HR pillars",
    image: "/images/about-hero.jpg",
    imagePos: "object-[28%_45%]",
    icon: Building2,
  },
  {
    label: "Partner Program",
    href: "/partner",
    description: "Channel, reseller & advisory ecosystem",
    image: "/images/about-innovation.jpg",
    imagePos: "object-[50%_38%]",
    icon: Handshake,
  },
  {
    label: "Shop",
    href: "/shop",
    description: "Add-ons and enterprise services",
    image: "/images/pricing-hero.jpg",
    imagePos: "object-[78%_35%]",
    icon: ShoppingBag,
  },
  {
    label: "Reach Us",
    href: "/contact",
    description: "Talk directly with our HR team",
    image: "/images/contact-hero.jpg",
    imagePos: "object-[75%_45%]",
    icon: Mail,
  },
];

function NavDropdown({
  label,
  items,
  isOpen,
  isActive,
  onOpen,
  onToggle,
  onClose,
}: {
  label: string;
  items: DropdownItem[];
  isOpen: boolean;
  isActive: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
}) {
  const hoveredAtRef = React.useRef<number>(0);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        if (!isOpen) hoveredAtRef.current = Date.now();
        onOpen();
      }}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={() => {
          // If the menu just opened from hover (< 350ms ago), keep it open instead of closing on click
          if (isOpen && Date.now() - hoveredAtRef.current < 350) return;
          onToggle();
        }}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        data-active={isActive || isOpen ? "true" : "false"}
        className={cn(
          "nav-link-animated inline-flex h-9 items-center gap-1 px-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#39FF88] rounded-md",
          isActive || isOpen
            ? "text-[#0284C7] font-semibold dark:text-[#39FF88]"
            : "text-[#0C2340]/85 hover:text-[#0284C7] dark:text-[#C6D6CC] dark:hover:text-white"
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200 opacity-80",
            isOpen && "rotate-180 text-[#0284C7] dark:text-[#39FF88]"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="animate-dropdown-in absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[444px]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#CFE4F7] bg-white p-2.5 shadow-[0_24px_64px_-12px_rgba(12,35,64,0.24),0_6px_20px_-4px_rgba(2,132,199,0.14)] dark:border-[#1B3B2B] dark:bg-[#06140D] dark:shadow-[0_26px_64px_-16px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(0,200,117,0.42)]">
            {/* Subtle top accent hairline (solid crisp surface — zero distracting dots or bleed-through) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#0284C7] to-transparent dark:via-[#39FF88]"
            />
            <div className="relative z-10 space-y-1.5">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    role="menuitem"
                    className="group flex items-center gap-3.5 rounded-xl border border-transparent p-2 transition-all duration-200 hover:translate-x-0.5 hover:border-[#BAE6FD] hover:bg-[#F0F7FF] hover:shadow-[0_10px_24px_-12px_rgba(2,132,199,0.3)] dark:hover:border-[#00C875]/45 dark:hover:bg-[#0D2618] dark:hover:shadow-[0_8px_24px_-12px_rgba(0,200,117,0.35)]"
                  >
                    <div className="relative h-16 w-[96px] shrink-0 overflow-hidden rounded-xl border border-[#DCEBFA] bg-[#E8F4FF] shadow-sm ring-1 ring-inset ring-black/5 dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:ring-white/10">
                      <Image
                        src={item.image}
                        alt={item.label}
                        fill
                        sizes="256px"
                        quality={90}
                        className={cn(
                          "object-cover brightness-105 contrast-105 transition-transform duration-300 group-hover:scale-110",
                          item.imagePos ?? "object-center"
                        )}
                      />
                      <span className="absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center rounded-md bg-white/95 text-[#0284C7] shadow-sm dark:bg-[#06140D]/90 dark:text-[#39FF88]">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-bold text-[#0C2340] group-hover:text-[#0284C7] transition-colors dark:text-white dark:group-hover:text-[#39FF88]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-snug text-[#516A84] dark:text-[#A3B5AA]">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = React.useState<"product" | "company" | null>(null);
  const navRef = React.useRef<HTMLDivElement>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenuNow = React.useCallback((menu: "product" | "company") => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  }, []);

  const scheduleClose = React.useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  }, []);

  const closeNow = React.useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(null);
  }, []);

  React.useEffect(() => {
    closeNow();
  }, [pathname, closeNow]);

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openMenu]);

  const productActive = PRODUCT_MENU.some((i) => pathname.startsWith(i.href));
  const companyActive = COMPANY_MENU.some((i) => pathname.startsWith(i.href));

  return (
    <header className="animate-header-in sticky top-0 z-40 w-full bg-[#F0F7FF]/95 border-b border-[#CFE4F7] shadow-[0_4px_24px_rgba(2,132,199,0.08)] backdrop-blur-xl transition-colors duration-300 dark:bg-[#030705]/90 dark:border-[#1B3B2B]/80 dark:shadow-[0_6px_30px_rgba(0,0,0,0.45)]">
      <div
        ref={navRef}
        className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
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

        {/* Center Desktop Navigation with Dropdowns */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          <Link
            href="/"
            data-active={pathname === "/" ? "true" : "false"}
            className={cn(
              "nav-link-animated inline-flex h-9 items-center px-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap",
              pathname === "/"
                ? "text-[#0284C7] font-semibold dark:text-[#39FF88]"
                : "text-[#0C2340]/85 hover:text-[#0284C7] dark:text-[#C6D6CC] dark:hover:text-white"
            )}
          >
            Home
          </Link>

          <NavDropdown
            label="Product"
            items={PRODUCT_MENU}
            isOpen={openMenu === "product"}
            isActive={productActive}
            onOpen={() => openMenuNow("product")}
            onToggle={() => (openMenu === "product" ? closeNow() : openMenuNow("product"))}
            onClose={scheduleClose}
          />

          <Link
            href="/pricing-plan"
            data-active={pathname.startsWith("/pricing-plan") ? "true" : "false"}
            className={cn(
              "nav-link-animated inline-flex h-9 items-center px-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap",
              pathname.startsWith("/pricing-plan")
                ? "text-[#0284C7] font-semibold dark:text-[#39FF88]"
                : "text-[#0C2340]/85 hover:text-[#0284C7] dark:text-[#C6D6CC] dark:hover:text-white"
            )}
          >
            Pricing
          </Link>

          <NavDropdown
            label="Company"
            items={COMPANY_MENU}
            isOpen={openMenu === "company"}
            isActive={companyActive}
            onOpen={() => openMenuNow("company")}
            onToggle={() => (openMenu === "company" ? closeNow() : openMenuNow("company"))}
            onClose={scheduleClose}
          />
        </nav>

        {/* Right Desktop Action Cluster */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <ThemeToggle className="border-[#BAE6FD] bg-white text-[#0284C7] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-[#A7FFC9] dark:hover:border-[#00C875]/60 dark:hover:bg-[#133122] dark:hover:text-white" />

          <Link
            href="/login"
            className={cn(
              "inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-semibold transition-all duration-200 whitespace-nowrap",
              pathname.startsWith("/login")
                ? "border-[#0284C7] bg-[#E0F2FE] text-[#0369A1] dark:border-[#39FF88] dark:bg-[#00C875]/15 dark:text-[#39FF88]"
                : "border-[#BAE6FD] bg-white text-[#0C2340] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#06140D] dark:text-[#E6F2EB] dark:hover:border-[#00C875]/60 dark:hover:text-white"
            )}
          >
            Web Login
          </Link>

          <Link
            href="/register"
            className="btn-cinematic-pill group h-9 bg-[#0284C7] pl-4 pr-1.5 text-[13px] font-bold text-white shadow-[0_6px_20px_-6px_rgba(2,132,199,0.55)] hover:bg-[#0369A1] dark:bg-[#00C875] dark:text-[#030705] dark:shadow-[0_0_24px_-6px_rgba(0,200,117,0.7)] dark:hover:bg-[#39FF88] whitespace-nowrap"
          >
            <span>Free Trial</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#030705] dark:text-[#39FF88]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="border-[#BAE6FD] bg-white text-[#0284C7] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-[#A7FFC9] dark:hover:border-[#00C875]/60 dark:hover:bg-[#133122] dark:hover:text-white" />
          <MobileNavigation />
        </div>
      </div>
      <PageScrollProgress />
    </header>
  );
}
