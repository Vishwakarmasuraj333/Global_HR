import type { Metadata } from "next";
import Link from "next/link";
import { UserPlus, Settings, BarChart3, ShieldCheck, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { TrialSection } from "@/components/home/TrialSection";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "How to Use",
  description:
    "Step-by-step guide to launching your Global HR 14-day free trial and configuring your organisation.",
};

const STEPS = [
  {
    step: "01",
    icon: UserPlus,
    title: "Start Your Free 14-Day Trial",
    description:
      "Enter your name, work email, and company name using any free trial form on the homepage or registration page. No credit card required.",
    cta: { label: "Sign Up Now", href: "/register" },
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Verify Email & Access Your Workspace",
    description:
      "Your unique organization workspace is created automatically with a 14-day trial window tracked in real time. Verify your email to activate full access.",
    cta: { label: "Web Login", href: "/login" },
  },
  {
    step: "03",
    icon: Settings,
    title: "Invite Your Team & Set Roles",
    description:
      "Assign appropriate access levels across HR Managers, Employees, Vendors, Support specialists, and Implementation Partners.",
    cta: { label: "Explore Tour", href: "/tour" },
  },
  {
    step: "04",
    icon: BarChart3,
    title: "Track Analytics & Manage Performance",
    description:
      "Use HR analytics, performance management, talent tools, and secure document storage to streamline everyday people operations.",
    cta: { label: "View Plans", href: "/pricing-plan" },
  },
];

export default function HowToUsePage() {
  return (
    <>
      <PageHero
        eyebrow="Getting Started Guide"
        title="How to Use Global HR"
        description="Get your organisation up and running in four simple steps."
        accent="charcoal"
        image="/images/at-a-glance-puzzle.jpg"
        imageAlt="Hands connecting glowing puzzle pieces representing smooth Global HR onboarding"
        imageClassName="object-center"
      />

      <section className="relative overflow-hidden py-16 bg-gradient-to-b from-[#EFF7FF] via-[#F6FAFF] to-[#E6F2FF] dark:bg-none dark:bg-[#06140D]">
        <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-[#39FF88] opacity-70" />
        <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.step}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={Math.floor(idx / 2) * 110}
                >
                  <div className="card-elevate h-full rounded-2xl border border-[#CFE4F7] bg-white/95 p-7 shadow-sm flex flex-col justify-between dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-heading text-3xl font-extrabold text-[#0284C7]/35 dark:text-[#39FF88]/35">
                          {item.step}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18] dark:text-[#39FF88]">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h2 className="font-heading text-lg font-bold text-[#0C2340] dark:text-white">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5">
                      <Link
                        href={item.cta.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0C2340] dark:text-[#39FF88] dark:hover:text-white transition-colors"
                      >
                        {item.cta.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <TrialSection />
    </>
  );
}
