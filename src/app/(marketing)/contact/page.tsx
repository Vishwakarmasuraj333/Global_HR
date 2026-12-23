import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Route,
  Lock,
  Headphones,
  Clock,
  ShieldCheck,
  ArrowRight,
  Building2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { AnimatedHeroHeading, AnimatedHeroSubtitle } from "@/components/ui/AnimatedHeroText";

export const metadata: Metadata = {
  title: "Contact Us Today — Reach Global HR",
  description:
    "Contact the Global HR team for product walkthroughs, pricing quotes, free data migration enquiries, partner registrations, and support.",
};

interface ContactFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const CONTACT_FEATURES: ContactFeature[] = [
  {
    id: "your-hr",
    title: "Your HR, your way",
    description: "The perfect fit for your growing organization.",
    icon: Route,
  },
  {
    id: "secure-reliable",
    title: "Secure and reliable",
    description:
      "Gain total peace of mind with a single, secure storage place for all your HR documents.",
    icon: Lock,
  },
  {
    id: "excellent-support",
    title: "Excellent Support",
    description:
      "Align objectives and nurture talent to unlock the potential within your organization.",
    icon: Headphones,
  },
];

const ECOSYSTEM_LINKS = [
  { label: "Register as Vendor", href: "/register/vendor" },
  { label: "Register as Support", href: "/register/support" },
  { label: "Register as Partner", href: "/register/partner" },
];

export default function ContactPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO BANNER — Matching globalhruk.com/contact tablet & desk theme */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative w-full overflow-hidden bg-[#E6F3FF] text-[#0C2340] dark:bg-[#050506] dark:text-white min-h-[420px] sm:min-h-[490px] lg:min-h-[540px] flex items-center border-b border-[#CFE4F7] dark:border-[#27272A]/60"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/contact-hero.jpg"
              alt="Minimalist office desk with a tablet showing a contact form layout"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[76%_45%] opacity-100 brightness-[1.01] contrast-[1.05] saturate-[1.06] dark:opacity-100 dark:brightness-[0.86] dark:contrast-[1.06] dark:saturate-[1.06] transition-all duration-500"
            />
          </div>
        </div>

        {/* Clean crystal-clear veil keeping tablet vivid on right and text sharp on left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/30 via-transparent to-[#E6F3FF]/35 md:bg-gradient-to-r md:from-[#E6F3FF]/45 md:via-[#E6F3FF]/15 md:to-transparent dark:from-[#050506]/28 dark:via-transparent dark:to-[#050506]/35 dark:md:from-[#050506]/42 dark:md:via-[#050506]/12 dark:md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_48%_at_28%_48%,rgba(255,255,255,0.44)_0%,rgba(255,255,255,0.14)_60%,transparent_100%)] dark:bg-[radial-gradient(ellipse_48%_50%_at_28%_48%,rgba(5,5,6,0.36)_0%,rgba(5,5,6,0.10)_62%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid={false} className="text-[#38BDF8] dark:text-white opacity-30 dark:opacity-25" />

        <div className="relative z-10 mx-auto w-full max-w-[1170px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="animate-hero-down inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0284C7] shadow-sm dark:border-white/20 dark:bg-[#0D0D10]/75 dark:text-[#E4E4E7] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-white" aria-hidden="true" />
              Reach Us
            </span>

            <AnimatedHeroHeading
              id="contact-hero-heading"
              text="Contact Us Today"
              accentWords={1}
              align="left"
              className="mt-4 text-3xl sm:text-4xl lg:text-[46px]"
            />

            <AnimatedHeroSubtitle
              text="Have a question about Global HR, our 14-day free trial, or a tailored walkthrough? Send us a message and our specialists will get back to you promptly."
              align="left"
              startDelay={0.42}
              className="mt-3 text-sm sm:text-base lg:text-lg"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#FFFFFF]/80"
        />
      </section>

      {/* 2. MAIN CONTACT SECTION — 3 Brand Pillars + Real Working Form */}
      <section
        aria-labelledby="contact-main-heading"
        className="w-full bg-brand-surface py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <h2
              id="contact-main-heading"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-charcoal"
            >
              Contact Us Today
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Fill out the form below — every enquiry is validated securely and
              routed straight to our HR team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
            {/* Left Column: 3 Signature Pillars + Support & Ecosystem Cards */}
            <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
              {CONTACT_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/45 hover:shadow-card"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue-light text-brand-dark transition-colors duration-200 group-hover:bg-brand-dark group-hover:text-white">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-base font-bold text-brand-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Support Hours & Ecosystem Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-brand-charcoal">
                      Business Hours
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                      Monday – Friday, 9:00 AM – 5:00 PM (UK Support Desk)
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-brand-charcoal mb-2.5">
                    <Building2
                      className="h-4 w-4 text-brand-blue"
                      aria-hidden="true"
                    />
                    Ecosystem Registrations
                  </div>
                  <ul className="space-y-2">
                    {ECOSYSTEM_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-dark hover:text-brand-blue transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Security Note */}
              <div className="flex items-start gap-2.5 rounded-xl border border-sky-200 bg-brand-blue-light/65 p-4 text-xs leading-relaxed text-slate-700">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
                  aria-hidden="true"
                />
                <span>
                  Your enquiry is transmitted securely and routed directly to
                  our UK specialist team.
                </span>
              </div>
            </ScrollReveal>

            {/* Right Column: Real Interactive Contact Form Card */}
            <ScrollReveal direction="right" delay={140} className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-elevated">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-charcoal">
                  Send Us a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Share your requirements and our team will respond with tailored
                  guidance.
                </p>
              </div>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
