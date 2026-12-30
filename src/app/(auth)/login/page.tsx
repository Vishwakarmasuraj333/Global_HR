import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { Loader } from "@/components/ui/Loader";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { AnimatedHeroHeading, AnimatedHeroSubtitle } from "@/components/ui/AnimatedHeroText";

export const metadata: Metadata = {
  title: "Web Login",
  description: "Sign in to your Global HR workspace, partner portal, or admin console.",
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[#CFE4F7] bg-white/95 p-7 sm:p-9 shadow-[0_24px_64px_-18px_rgba(2,132,199,0.22)] backdrop-blur-xl dark:border-[#38BDF8]/25 dark:bg-[#0B101B]/90 dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.9),0_0_50px_-24px_rgba(56,189,248,0.35)]">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="hidden dark:flex items-center justify-center">
          <BrandLogo variant="dark" size="lg" />
        </div>
        <div className="flex dark:hidden items-center justify-center">
          <BrandLogo variant="light" size="lg" />
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#0369A1] dark:border-[#38BDF8]/35 dark:bg-[#0D1A2B]/85 dark:text-[#7DD3FC]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#F5B942]" aria-hidden="true" />
          Secure Access
        </div>
        <AnimatedHeroHeading
          text="Web Login"
          accentWords={1}
          align="center"
          className="mt-2.5 text-2xl sm:text-3xl !drop-shadow-none"
        />
        <AnimatedHeroSubtitle
          text="Access your Global HR account securely"
          align="center"
          startDelay={0.28}
          className="mt-1 text-xs sm:text-sm font-medium !text-[#4A6580] dark:!text-[#A1A1AA] !drop-shadow-none"
        />
      </div>
      <Suspense fallback={<Loader label="Loading login form..." />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
