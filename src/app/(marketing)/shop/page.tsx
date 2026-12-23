import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { PageHero } from "@/components/marketing/PageHero";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { formatPriceCents } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop & Add-Ons",
  description:
    "Browse Global HR subscription packages and request quotes for commercial licensing.",
};

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const plans = await prisma.plan.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <PageHero
        eyebrow="Global HR Shop"
        title="Software Plans & Licensing"
        description="Start immediately with our free 14-day trial or request a commercial quotation tailored to your organisation."
        accent="dark"
        image="/images/pricing-hero.jpg"
        imageAlt="Professional reviewing Global HR software licensing plans"
        imageClassName="object-[75%_30%]"
      />

      <section className="relative overflow-hidden py-16 bg-gradient-to-b from-[#EFF7FF] via-[#F6FAFF] to-[#E6F2FF] dark:bg-none dark:bg-[#0D0D10]">
        <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-white opacity-70" />
        <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, idx) => (
              <ScrollReveal
                key={plan.id}
                direction={idx % 3 === 0 ? "left" : idx % 3 === 1 ? "up" : "right"}
                delay={idx * 90}
              >
                <div className="card-elevate flex h-full flex-col rounded-2xl border border-[#CFE4F7] bg-white/95 p-6 shadow-sm dark:border-[#27272A] dark:bg-[#121216]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] dark:border-[#FFFFFF]/35 dark:bg-[#18181B] dark:text-white mb-4">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-[#0C2340] dark:text-white">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-2xl font-extrabold text-[#0284C7] dark:text-white">
                    {plan.isCustomPricing
                      ? "Custom Quote"
                      : formatPriceCents(plan.monthlyPriceCents, plan.currency)}
                  </p>
                  <p className="mt-2 text-xs text-[#4A6580] dark:text-[#A1A1AA] leading-relaxed flex-1">
                    {plan.description}
                  </p>
                  <div className="mt-6">
                    {plan.isTrialPlan ? (
                      <Link
                        href="/register"
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#0284C7] text-xs font-bold text-white hover:bg-[#0369A1] dark:bg-[#FFFFFF] dark:text-[#050506] dark:hover:bg-[#FFFFFF] transition-colors"
                      >
                        Activate Free Trial
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href={`/contact?subject=${encodeURIComponent(`Shop enquiry: ${plan.name}`)}`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#0C2340] text-xs font-semibold text-white hover:bg-[#0284C7] dark:bg-[#18181B] dark:border dark:border-[#FFFFFF]/40 dark:text-[#D4D4D8] dark:hover:bg-[#FFFFFF] dark:hover:text-[#050506] transition-colors"
                      >
                        Request Commercial Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={140}>
            <div className="mt-10 rounded-xl border border-[#BAE6FD] bg-[#E0F2FE]/70 p-4 text-xs text-[#0C2340] dark:border-[#FFFFFF]/35 dark:bg-[#18181B]/60 dark:text-[#F4F4F5] flex items-start gap-2.5 max-w-3xl mx-auto">
              <ShieldCheck className="h-4 w-4 text-[#0284C7] dark:text-white shrink-0 mt-0.5" />
              <p>
                <strong>Commercial orders:</strong> Online card checkout is not
                enabled yet. Please submit a commercial quote request and our UK
                team will assist with tailored onboarding and invoicing.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
