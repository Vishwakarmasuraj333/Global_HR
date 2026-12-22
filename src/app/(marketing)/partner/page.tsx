import type { Metadata } from "next";
import Link from "next/link";
import { Handshake, Globe2, Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { getServerSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { PageHero } from "@/components/marketing/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner Home portal for Global HR implementation, referral, and regional channel partners.",
};

export const dynamic = "force-dynamic";

export default async function PartnerPage() {
  const session = await getServerSession();
  const partnerRecord = session
    ? await prisma.partner.findUnique({ where: { userId: session.sub } })
    : null;

  return (
    <>
      <PageHero
        eyebrow="Partner Ecosystem"
        title="Partner's Home"
        description="Grow with Global HR as an authorised implementation, advisory, or regional channel partner."
        accent="dark"
        image="/images/about-innovation.jpg"
        imageAlt="Executive holding illuminated innovation lightbulb symbolising Global HR partnerships"
        imageClassName="object-[50%_38%]"
      />

      <section className="relative overflow-hidden py-16 bg-gradient-to-b from-[#EFF7FF] via-[#F6FAFF] to-[#E6F2FF] dark:bg-none dark:bg-[#06140D]">
        <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-[#39FF88] opacity-70" />
        <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8">
          {partnerRecord ? (
            <div className="rounded-2xl border border-[#BAE6FD] bg-white/95 p-7 shadow-sm mb-10 dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#39FF88]">
                    Authenticated Partner Profile
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-[#0C2340] dark:text-white">
                    {partnerRecord.companyName}
                  </h2>
                  <p className="mt-1 text-sm text-[#4A6580] dark:text-[#A3B5AA]">
                    Partner Code:{" "}
                    <span className="font-mono font-semibold text-[#0284C7] dark:text-[#39FF88]">
                      {partnerRecord.partnerCode}
                    </span>
                    {partnerRecord.region ? ` · Region: ${partnerRecord.region}` : ""}
                  </p>
                </div>
                <Badge
                  variant={
                    partnerRecord.status === "APPROVED" ||
                    partnerRecord.status === "ACTIVE"
                      ? "green"
                      : partnerRecord.status === "REJECTED"
                        ? "red"
                        : "amber"
                  }
                >
                  {partnerRecord.status}
                </Badge>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E0F2FE] dark:border-[#1B3B2B] flex flex-wrap gap-6 text-xs text-[#4A6580] dark:text-[#A3B5AA]">
                <span>Registered: {formatDate(partnerRecord.createdAt)}</span>
                <Link
                  href="/dashboard"
                  className="text-[#0284C7] font-semibold hover:text-[#0C2340] dark:text-[#39FF88] dark:hover:text-white"
                >
                  Open Account Dashboard →
                </Link>
              </div>
            </div>
          ) : (
            <ScrollReveal direction="down">
              <div className="rounded-2xl border border-[#CFE4F7] bg-white/95 p-7 shadow-sm mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#0C2340] dark:text-white">
                    Already a Global HR Partner?
                  </h2>
                  <p className="mt-1 text-sm text-[#4A6580] dark:text-[#A3B5AA]">
                    Sign in with your partner credentials to view your partner code
                    and approval status, or apply to join our network.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/login?type=partner"
                    className="inline-flex h-10 items-center rounded-full border border-[#0284C7] px-5 text-sm font-semibold text-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#00C875]/50 dark:text-[#A7FFC9] dark:hover:bg-[#0F261A]"
                  >
                    Partner Login
                  </Link>
                  <Link
                    href="/register/partner"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0284C7] px-5 text-sm font-bold text-white hover:bg-[#0369A1] dark:bg-[#00C875] dark:text-[#030705] dark:hover:bg-[#39FF88] transition-colors"
                  >
                    Register as Partner
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Handshake,
                title: "Dedicated Enablement",
                text: "Collaborate directly with Global HR specialists for client onboarding, product demos, and rollout planning.",
              },
              {
                icon: Globe2,
                title: "Regional Reach",
                text: "Bring modern cloud HR software to organisations in your territory with a unique trackable partner code.",
              },
              {
                icon: Award,
                title: "Approved Ecosystem",
                text: "Every partner application is reviewed by administrators with full RBAC portal protection and audit trails.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.title}
                  direction={idx === 0 ? "left" : idx === 1 ? "up" : "right"}
                  delay={idx * 90}
                >
                  <div className="card-elevate h-full rounded-2xl border border-[#CFE4F7] bg-white/95 p-6 shadow-sm dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0284C7] dark:border-[#00C875]/35 dark:bg-[#062B18] dark:text-[#39FF88] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0C2340] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A6580] dark:text-[#A3B5AA] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#1E3A5F] dark:text-[#E6F2EB]">
            {[
              "Unique Global HR Partner ID generated on signup",
              "Real-time approval status in Admin Console",
              "Direct access to product tour & licensing enquiries",
            ].map((b, idx) => (
              <ScrollReveal
                key={b}
                direction={idx === 0 ? "left" : idx === 1 ? "up" : "right"}
                delay={idx * 80}
              >
                <div className="flex h-full items-center gap-2 rounded-xl border border-[#CFE4F7] bg-white/90 px-4 py-3 dark:border-[#1B3B2B] dark:bg-[#0A1B12]">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7] dark:text-[#39FF88] shrink-0" />
                  <span>{b}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
