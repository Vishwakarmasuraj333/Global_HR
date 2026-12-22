import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  Handshake,
  Headphones,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand/BrandLogo";

export type RegisterPathway = "STANDARD" | "VENDOR" | "SUPPORT" | "PARTNER";

const PATHWAY_META: Record<
  RegisterPathway,
  {
    eyebrow: string;
    heading: string;
    subheading: string;
    trialNote: string;
    highlights: Array<{ icon: React.ComponentType<{ className?: string }>; title: string; text: string }>;
  }
> = {
  STANDARD: {
    eyebrow: "14-Day Free Trial",
    heading: "Bring every HR workflow into one secure platform.",
    subheading:
      "Provision a real multi-tenant workspace for your organisation with role-based permissions and live HR modules.",
    trialNote: "No credit card required. Trial starts immediately upon account creation.",
    highlights: [
      {
        icon: Users,
        title: "Core HR & People Directory",
        text: "Centralise employee records, departments, designations, and organisational hierarchy.",
      },
      {
        icon: CalendarCheck2,
        title: "Attendance & Leave Workflows",
        text: "Track daily check-ins, overtime, leave applications, and holiday calendars.",
      },
      {
        icon: BarChart3,
        title: "Payroll, Recruitment & Analytics",
        text: "Manage draft payroll runs, hiring pipelines, performance reviews, and CSV exports.",
      },
      {
        icon: ShieldCheck,
        title: "Enterprise Security & RBAC",
        text: "Bcrypt hashing, signed HttpOnly sessions, audit logging, and strict tenant isolation.",
      },
    ],
  },
  VENDOR: {
    eyebrow: "Vendor Network",
    heading: "Partner with Global HR to reach growing employers.",
    subheading:
      "Submit your business profile for administrator review to list HR services and solutions across our ecosystem.",
    trialNote: "Applications are reviewed by Global HR administrators before activation.",
    highlights: [
      {
        icon: Store,
        title: "Marketplace Visibility",
        text: "Present your payroll, benefits, training, or compliance offering to HR teams.",
      },
      {
        icon: ShieldCheck,
        title: "Verified Onboarding",
        text: "Every vendor account undergoes manual review for quality and compliance.",
      },
      {
        icon: Briefcase,
        title: "Dedicated Account Workspace",
        text: "Track application status and profile details directly from your dashboard.",
      },
    ],
  },
  SUPPORT: {
    eyebrow: "Support Programme",
    heading: "Help organisations run Global HR smoothly.",
    subheading:
      "Apply for a specialist support account to assist teams with onboarding, workflows, and platform enquiries.",
    trialNote: "Support permissions are enabled following administrator approval.",
    highlights: [
      {
        icon: Headphones,
        title: "Enquiry & Ticket Handling",
        text: "Access authorised contact enquiries and ticket queues once approved.",
      },
      {
        icon: ShieldCheck,
        title: "Scoped Role Permissions",
        text: "Least-privilege RBAC protects customer and employee records at all times.",
      },
      {
        icon: CheckCircle2,
        title: "Transparent Review Status",
        text: "Sign in immediately after applying to view your approval status.",
      },
    ],
  },
  PARTNER: {
    eyebrow: "Partner With Us",
    heading: "Become an authorised Global HR channel partner.",
    subheading:
      "Receive a unique partner code and collaborate with organisations modernising their people operations.",
    trialNote: "A unique partner code is issued immediately; portal access follows review.",
    highlights: [
      {
        icon: Handshake,
        title: "Unique Partner Code",
        text: "Automatically generated on submission and linked directly to your account.",
      },
      {
        icon: BarChart3,
        title: "Regional Collaboration",
        text: "Support advisory, implementation, and rollout across your target region.",
      },
      {
        icon: ShieldCheck,
        title: "Enterprise Governance",
        text: "Full audit trails and verified account workflows built into the platform.",
      },
    ],
  },
};

const PATHWAY_CARDS: Array<{
  type: RegisterPathway;
  href: string;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    type: "STANDARD",
    href: "/register",
    label: "14-Day Free Trial",
    desc: "For companies launching their HRMS workspace",
    icon: Users,
  },
  {
    type: "VENDOR",
    href: "/register/vendor",
    label: "Register as Vendor",
    desc: "Offer HR services & marketplace solutions",
    icon: Store,
  },
  {
    type: "SUPPORT",
    href: "/register/support",
    label: "Register as Support",
    desc: "Apply as a customer support specialist",
    icon: Headphones,
  },
  {
    type: "PARTNER",
    href: "/register/partner",
    label: "Register as Partner",
    desc: "Channel & implementation partners",
    icon: Handshake,
  },
];

export function RegisterShell({
  type,
  title,
  subtitle,
  children,
}: {
  type: RegisterPathway;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const meta = PATHWAY_META[type];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#CFE4F7] bg-white shadow-[0_24px_64px_-20px_rgba(2,132,199,0.2)] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:shadow-elevated">
        {/* Left Branding & Benefits Panel */}
        <aside className="lg:col-span-5 bg-gradient-to-br from-[#0C2340] via-[#0369A1] to-[#0284C7] dark:from-[#030705] dark:via-[#062B18] dark:to-[#06140D] p-7 sm:p-9 lg:p-10 text-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#0284C7]/20 dark:border-[#1B3B2B]/80">
          <div>
            <Link
              href="/"
              aria-label="Global HR Home"
              className="group inline-flex items-center transition-transform duration-200 hover:scale-[1.02]"
            >
              <BrandLogo variant="dark" size="md" />
            </Link>

            <span className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E0F2FE] dark:border-[#39FF88]/30 dark:bg-[#00C875]/15 dark:text-[#A7FFC9]">
              {meta.eyebrow}
            </span>

            <h2 className="mt-4 font-heading text-2xl sm:text-[26px] font-bold leading-snug text-white">
              {meta.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sky-100/90 dark:text-slate-300">
              {meta.subheading}
            </p>

            <ul className="mt-7 space-y-4">
              {meta.highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#BAE6FD] border border-white/25 dark:bg-[#00C875]/20 dark:text-[#39FF88] dark:border-[#00C875]/30">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-sky-100/85 dark:text-slate-300">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-white/20 dark:border-white/10">
            <div className="flex items-start gap-2.5 text-xs text-sky-50/90 dark:text-slate-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7DD3FC] dark:text-[#39FF88] mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">{meta.trialNote}</p>
            </div>
          </div>
        </aside>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-9 lg:p-10 dark:bg-[#0A1B12]">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#39FF88]">
              {meta.eyebrow}
            </p>
            <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#0C2340] dark:text-white">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-[#4A6580] dark:text-[#A3B5AA]">
              {subtitle}
            </p>
          </div>

          {children}
        </div>
      </div>

      {/* Registration Pathway Selector Cards */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PATHWAY_CARDS.map((card) => {
          const Icon = card.icon;
          const active = card.type === type;
          return (
            <Link
              key={card.type}
              href={card.href}
              className={cn(
                "group card-elevate flex items-start gap-3 rounded-xl border p-4 transition-colors",
                active
                  ? "border-[#0284C7] bg-white shadow-sm dark:border-[#39FF88] dark:bg-[#0A1B12]"
                  : "border-[#CFE4F7] bg-white/85 text-[#0C2340] hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1B3B2B] dark:bg-[#06140D]/90 dark:text-white dark:hover:border-[#00C875]/70 dark:hover:bg-[#062B18]"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  active
                    ? "bg-[#0284C7] text-white dark:bg-[#00C875]/20 dark:text-[#39FF88]"
                    : "bg-[#E0F2FE] text-[#0284C7] dark:bg-[#00C875]/15 dark:text-[#39FF88]"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-xs font-bold",
                    "text-[#0C2340] dark:text-white"
                  )}
                >
                  {card.label}
                </p>
                <p
                  className={cn(
                    "mt-0.5 text-[11px] leading-snug",
                    "text-[#4A6580] dark:text-[#A3B5AA]"
                  )}
                >
                  {card.desc}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
