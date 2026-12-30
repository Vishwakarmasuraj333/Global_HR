"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronUp, Facebook, Linkedin, ShieldCheck, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TrialForm } from "@/components/forms/TrialForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SectionStarfield } from "@/components/three/SectionStarfield";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    ariaLabel: "Global HR on Facebook",
    icon: Facebook,
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    ariaLabel: "Global HR on Twitter",
    icon: Twitter,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    ariaLabel: "Global HR on LinkedIn",
    icon: Linkedin,
  },
];

export function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-[#E8F4FF] via-[#F2F8FF] to-[#DFEEFF] text-[#1E3A5F] mt-auto border-t border-[#CFE4F7] dark:bg-none dark:bg-[#050506] dark:text-[#D4D4D8] dark:border-[#27272A]/80">
      {/* Subtle living starfield & architectural grid behind text */}
      <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-white opacity-85 dark:opacity-75" />
      <div className="emerald-hairline absolute inset-x-0 top-0" aria-hidden="true" />
      {/* Ambient bottom glow behind the signature GLOBAL HR wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-[320px] w-[960px] max-w-full rounded-full bg-[radial-gradient(ellipse,rgba(56,189,248,0.22)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse,rgba(14,165,233,0.18)_0%,rgba(245,185,66,0.08)_46%,transparent_72%)] blur-3xl"
      />

      {/* Top Executive Action Strip */}
      <div className="relative z-10 border-b border-[#CFE4F7] bg-white/70 backdrop-blur-sm dark:border-[#27272A]/70 dark:bg-[#0D0D10]/80">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:text-white">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Enterprise Multi-Tenant Platform
            </p>
            <h2 className="mt-1 font-heading text-lg sm:text-xl font-bold text-[#0C2340] dark:text-white">
              Ready to streamline HR across your organisation?
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center rounded-full border border-[#BAE6FD] bg-white px-5 text-xs font-semibold text-[#0C2340] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#F4F4F5] dark:hover:border-white/60 dark:hover:bg-[#18181B] dark:hover:text-white"
            >
              Talk to Sales
            </Link>
            <Link
              href="/register"
              className="btn-cinematic-pill group h-10 bg-[#0284C7] pl-5 pr-1.5 text-xs font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-gradient-to-r dark:from-[#0EA5E9] dark:to-[#38BDF8] dark:text-[#04101E] dark:shadow-[0_0_24px_-6px_rgba(56,189,248,0.4)] dark:hover:brightness-110"
            >
              <span>Start 14-Day Trial</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0284C7] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12 dark:bg-[#050811] dark:text-[#38BDF8]">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand + About Us + Socials */}
          <ScrollReveal direction="up" delay={0} className="text-center sm:text-left">
            <Link
              href="/"
              aria-label="Global HR Home"
              className="group inline-flex items-center transition-transform duration-200 hover:-translate-y-0.5 mb-5"
            >
              <span className="hidden dark:inline-flex"><BrandLogo variant="dark" size="md" /></span>
              <span className="inline-flex dark:hidden"><BrandLogo variant="light" size="md" /></span>
            </Link>

            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white">
              About Us
            </h3>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <p className="text-sm leading-relaxed text-[#1E3A5F] dark:text-[#D4D4D8] max-w-xs mx-auto sm:mx-0">
              {siteConfig.companyAbout}
            </p>

            <h4 className="mt-8 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white">
              Connect With Us
            </h4>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BAE6FD] bg-white text-[#0284C7] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white dark:border-[#27272A] dark:bg-[#0D0D10] dark:text-[#D4D4D8] dark:hover:border-[#FFFFFF] dark:hover:bg-[#FFFFFF] dark:hover:text-[#050506] dark:hover:shadow-[0_0_24px_-4px_rgba(255,255,255,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#FFFFFF]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Column 2: Quick Links */}
          <ScrollReveal direction="up" delay={70} className="text-center sm:text-left">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white">
              Quick Links
            </h3>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <ul className="divide-y divide-[#CFE4F7] dark:divide-[#27272A]/65 text-sm">
              {siteConfig.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2.5 font-medium text-[#1E3A5F] transition-all duration-150 sm:hover:translate-x-1 hover:text-[#0284C7] dark:text-[#D4D4D8] dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Column 3: Free Trial Sign Up */}
          <ScrollReveal direction="up" delay={140} className="rounded-2xl border border-[#CFE4F7]/90 bg-white/75 p-5 backdrop-blur-md shadow-sm dark:border-[#27272A]/80 dark:bg-[#0D0D10]/75">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white text-center sm:text-left">
              Free Trial Sign Up
            </h3>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <TrialForm variant="footer" sourceForm="footer" />
          </ScrollReveal>

          {/* Column 4: Application + Partner With Us */}
          <ScrollReveal direction="up" delay={210} className="text-center sm:text-left">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white">
              Application
            </h3>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <ul className="divide-y divide-[#CFE4F7] dark:divide-[#27272A]/65 text-sm">
              {siteConfig.footerApplicationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2.5 font-medium text-[#1E3A5F] transition-all duration-150 sm:hover:translate-x-1 hover:text-[#0284C7] dark:text-[#D4D4D8] dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0C2340] dark:text-white">
              Partner With Us
            </h3>
            <div className="mt-2.5 mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#F5B942] mx-auto sm:mx-0" />
            <ul className="divide-y divide-[#CFE4F7] dark:divide-[#27272A]/65 text-sm">
              {siteConfig.footerPartnerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2.5 font-medium text-[#1E3A5F] transition-all duration-150 sm:hover:translate-x-1 hover:text-[#0284C7] dark:text-[#D4D4D8] dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>

      {/* Dedicated Signature Animated Moving GLOBAL HR Wordmark Band */}
      <div
        aria-hidden="true"
        className="relative z-10 select-none overflow-hidden border-t border-[#CFE4F7]/65 dark:border-[#27272A]/55 pt-5 sm:pt-6 pb-2 sm:pb-3"
      >
        {/* Left & right soft edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#E6F2FF] to-transparent dark:from-[#050506] dark:to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#E6F2FF] to-transparent dark:from-[#050506] dark:to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#E1F0FF] to-transparent dark:from-[#020503] dark:to-transparent z-10" />

        {/* Seamless infinite marquee track (duplicated for zero gap at any viewport) */}
        <div className="animate-footer-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {[0, 1, 2].map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span
                    className="block dark:hidden font-heading font-black uppercase leading-[0.9] tracking-[0.06em] whitespace-nowrap bg-gradient-to-b from-[#0284C7]/45 via-[#0EA5E9]/25 to-[#38BDF8]/10 bg-clip-text text-transparent px-4 sm:px-7"
                    style={{ fontSize: "clamp(2.4rem, 11vw, 9.5rem)" }}
                  >
                    GLOBAL HR
                  </span>
                  <span
                    className="hidden dark:block font-heading font-black uppercase leading-[0.9] tracking-[0.06em] whitespace-nowrap bg-gradient-to-b from-[#38BDF8]/35 via-[#E0F2FE]/22 to-[#F5B942]/0 bg-clip-text text-transparent px-4 sm:px-7"
                    style={{ fontSize: "clamp(2.4rem, 11vw, 9.5rem)" }}
                  >
                    GLOBAL HR
                  </span>
                  <span
                    className="h-2.5 w-2.5 sm:h-4 sm:w-4 shrink-0 rounded-full bg-[#0284C7]/30 dark:bg-[#F5B942]/40"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="relative z-10 border-t border-[#CFE4F7] bg-[#E1F0FF]/95 py-5 pl-4 pr-16 sm:px-16 text-center dark:border-[#27272A]/80 dark:bg-[#020503]/95">
        <p className="text-xs sm:text-sm font-medium text-[#1E3A5F] dark:text-[#D4D4D8]">
          © {siteConfig.copyrightYear}{" "}
          <span className="text-[#0C2340] dark:text-white font-semibold">{siteConfig.name}</span> —{" "}
          <span className="text-[#0284C7] dark:text-[#D4D4D8]">Progress Starts Inside.</span> All Rights Reserved
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="absolute right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#BAE6FD] bg-white text-[#0284C7] hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white dark:border-[#27272A] dark:bg-[#0D0D10] dark:text-[#D4D4D8] dark:hover:border-[#FFFFFF] dark:hover:bg-[#FFFFFF] dark:hover:text-[#050506] transition-all duration-200 hover:-translate-y-[55%] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#FFFFFF]"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      </div>
    </footer>
  );
}
