import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { Loader } from "@/components/ui/Loader";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = {
  title: "Web Login",
  description: "Sign in to your Global HR workspace, partner portal, or admin console.",
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[#CFE4F7] bg-white/95 p-7 sm:p-9 shadow-[0_24px_64px_-18px_rgba(2,132,199,0.22)] backdrop-blur-xl dark:border-[#1B3B2B] dark:bg-[#0A1B12]/90 dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.88),0_0_50px_-24px_rgba(0,200,117,0.4)]">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="hidden dark:flex items-center justify-center">
          <BrandLogo variant="dark" size="lg" />
        </div>
        <div className="flex dark:hidden items-center justify-center">
          <BrandLogo variant="light" size="lg" />
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#0369A1] dark:border-[#00C875]/40 dark:bg-[#062B18]/80 dark:text-[#39FF88]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Secure Access
        </div>
        <h1 className="mt-2.5 font-heading text-2xl font-bold text-[#0C2340] dark:text-white">
          Web Login
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#4A6580] dark:text-[#A3B5AA]">
          Access your Global HR account securely
        </p>
      </div>
      <Suspense fallback={<Loader label="Loading login form..." />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
