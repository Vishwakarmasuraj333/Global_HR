"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { trialRegistrationSchema } from "@/lib/validations/schemas";
import { cn } from "@/lib/utils";

type TrialFormValues = z.input<typeof trialRegistrationSchema>;

interface TrialFormProps {
  variant: "hero" | "light" | "footer";
  sourceForm: "hero" | "cta_section" | "footer" | "register_page";
}

export function TrialForm({ variant, sourceForm }: TrialFormProps) {
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TrialFormValues>({
    resolver: zodResolver(trialRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      companyName: "",
      sourceForm,
      website: "",
    },
  });

  async function onSubmit(values: TrialFormValues) {
    setFeedback(null);
    try {
      const response = await fetch("/api/trials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, sourceForm }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (Array.isArray(messages) && messages[0]) {
              setError(field as keyof TrialFormValues, {
                type: "server",
                message: String(messages[0]),
              });
            }
          }
        }
        setFeedback({
          type: "error",
          message:
            data.error ?? "Could not start your free trial. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        message:
          data.message ??
          "Your 14-day free trial is active! Please check your email for setup instructions.",
      });
      reset({
        name: "",
        email: "",
        companyName: "",
        sourceForm,
        website: "",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  const formIdPrefix = `trial-${sourceForm}`;

  if (variant === "footer") {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-3"
        aria-label="Footer Free Trial Sign Up Form"
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div>
          <label
            htmlFor={`${formIdPrefix}-name`}
            className="block text-[11px] font-medium text-[#4A6580] dark:text-[#A3B5AA] mb-1"
          >
            Name <span className="text-[#0284C7] dark:text-[#39FF88]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-name`}
            type="text"
            placeholder="Name"
            required
            aria-required="true"
            {...register("name")}
            className="w-full h-10 rounded-lg border border-[#1B3B2B] bg-[#06140D]/70 px-3 text-xs text-white placeholder:text-[#6B8777] focus:border-[#00C875] focus:outline-none focus:ring-1 focus:ring-[#00C875]"
          />
          {errors.name && (
            <p className="mt-1 text-[11px] font-medium text-red-400" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formIdPrefix}-email`}
            className="block text-[11px] font-medium text-[#4A6580] dark:text-[#A3B5AA] mb-1"
          >
            Email Address <span className="text-[#0284C7] dark:text-[#39FF88]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-email`}
            type="email"
            placeholder="Email Address"
            required
            {...register("email")}
            className="w-full h-10 rounded-lg border border-[#1B3B2B] bg-[#06140D]/70 px-3 text-xs text-white placeholder:text-[#6B8777] focus:border-[#00C875] focus:outline-none focus:ring-1 focus:ring-[#00C875]"
          />
          {errors.email && (
            <p className="mt-1 text-[11px] font-medium text-red-400" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formIdPrefix}-company`}
            className="block text-[11px] font-medium text-[#4A6580] dark:text-[#A3B5AA] mb-1"
          >
            Company Name <span className="text-[#0284C7] dark:text-[#39FF88]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-company`}
            type="text"
            placeholder="Company Name"
            required
            aria-required="true"
            {...register("companyName")}
            className="w-full h-10 rounded-lg border border-[#1B3B2B] bg-[#06140D]/70 px-3 text-xs text-white placeholder:text-[#6B8777] focus:border-[#00C875] focus:outline-none focus:ring-1 focus:ring-[#00C875]"
          />
          {errors.companyName && (
            <p className="mt-1 text-[11px] font-medium text-red-400" role="alert">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-cinematic-pill mt-1 h-10 w-full bg-[#00C875] px-5 text-xs font-bold text-[#030705] hover:bg-[#39FF88] disabled:opacity-60"
        >
          {isSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Start Free Trial
        </button>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "flex items-start gap-2 rounded-lg border px-3 py-2 text-[11px] leading-snug",
              feedback.type === "success"
                ? "border-[#00C875]/40 bg-[#062B18]/80 text-[#A7FFC9]"
                : "border-red-400/40 bg-red-950/70 text-red-200"
            )}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#39FF88]" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </form>
    );
  }

  if (variant === "hero") {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full max-w-[960px] mx-auto rounded-2xl border border-[#A7FFC9]/20 bg-[#06140D]/60 p-3 sm:p-3.5 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.88)] backdrop-blur-xl"
        aria-label="Hero Free Trial Registration Form"
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_218px] items-start">
          <div>
            <label htmlFor={`${formIdPrefix}-name`} className="sr-only">
              Name
            </label>
            <input
              id={`${formIdPrefix}-name`}
              type="text"
              placeholder="Name *"
              required
              aria-required="true"
              {...register("name")}
              className="h-[48px] w-full rounded-xl border border-[#A7FFC9]/20 bg-[#030705]/70 px-4 text-sm text-white placeholder:text-[#7D9A89] transition-all focus:border-[#39FF88] focus:outline-none focus:ring-2 focus:ring-[#00C875]/35"
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-left text-xs font-medium text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formIdPrefix}-email`} className="sr-only">
              Email Address
            </label>
            <input
              id={`${formIdPrefix}-email`}
              type="email"
              placeholder="Email Address *"
              required
              aria-required="true"
              {...register("email")}
              className="h-[48px] w-full rounded-xl border border-[#A7FFC9]/20 bg-[#030705]/70 px-4 text-sm text-white placeholder:text-[#7D9A89] transition-all focus:border-[#39FF88] focus:outline-none focus:ring-2 focus:ring-[#00C875]/35"
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-left text-xs font-medium text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formIdPrefix}-company`} className="sr-only">
              Company Name
            </label>
            <input
              id={`${formIdPrefix}-company`}
              type="text"
              placeholder="Company Name *"
              required
              aria-required="true"
              {...register("companyName")}
              className="h-[48px] w-full rounded-xl border border-[#A7FFC9]/20 bg-[#030705]/70 px-4 text-sm text-white placeholder:text-[#7D9A89] transition-all focus:border-[#39FF88] focus:outline-none focus:ring-2 focus:ring-[#00C875]/35"
            />
            {errors.companyName && (
              <p role="alert" className="mt-1.5 text-left text-xs font-medium text-red-400">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-cinematic-pill group h-[48px] w-full bg-[#00C875] pl-5 pr-2 text-sm font-bold text-[#030705] shadow-[0_0_32px_-6px_rgba(0,200,117,0.75)] hover:bg-[#39FF88] disabled:opacity-70"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <span className="flex-1 text-center">Start Free Trial</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#030705] text-[#39FF88] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </>
            )}
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "mt-3.5 mx-auto max-w-xl flex items-start gap-2.5 rounded-xl border px-4 py-3 text-left text-sm backdrop-blur-md",
              feedback.type === "success"
                ? "border-[#00C875]/45 bg-[#062B18]/85 text-[#A7FFC9]"
                : "border-red-400/50 bg-red-950/85 text-red-100"
            )}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#39FF88] mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </form>
    );
  }

  // CTA Section variant ("Ready to get started?") — adapts seamlessly to dark cinematic & crisp light themes
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-[960px] mx-auto rounded-2xl border border-[#CFE4F7] bg-white p-5 sm:p-6 shadow-[0_20px_50px_-18px_rgba(2,132,199,0.2)] backdrop-blur-xl dark:border-[#A7FFC9]/25 dark:bg-[#06140D]/80 dark:shadow-[0_24px_70px_-16px_rgba(0,0,0,0.88)]"
      aria-label="Free Trial Registration Form"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_218px] items-start">
        <div className="text-left">
          <label
            htmlFor={`${formIdPrefix}-name`}
            className="block text-xs font-semibold text-[#546B5E] dark:text-[#A3B5AA] mb-1.5"
          >
            Name <span className="text-[#0284C7] dark:text-[#00C875]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-name`}
            type="text"
            placeholder="Your full name"
            required
            aria-required="true"
            {...register("name")}
            className="h-[46px] w-full rounded-xl border border-[#CFE4F7] bg-white px-3.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 dark:border-[#1B3B2B] dark:bg-[#030705]/75 dark:text-white dark:placeholder:text-[#6B8777] dark:focus:border-[#00C875] dark:focus:ring-[#00C875]/30"
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="text-left">
          <label
            htmlFor={`${formIdPrefix}-email`}
            className="block text-xs font-semibold text-[#546B5E] dark:text-[#A3B5AA] mb-1.5"
          >
            Email Address <span className="text-[#0284C7] dark:text-[#00C875]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-email`}
            type="email"
            placeholder="you@company.com"
            required
            {...register("email")}
            className="h-[46px] w-full rounded-xl border border-[#CFE4F7] bg-white px-3.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 dark:border-[#1B3B2B] dark:bg-[#030705]/75 dark:text-white dark:placeholder:text-[#6B8777] dark:focus:border-[#00C875] dark:focus:ring-[#00C875]/30"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="text-left">
          <label
            htmlFor={`${formIdPrefix}-company`}
            className="block text-xs font-semibold text-[#546B5E] dark:text-[#A3B5AA] mb-1.5"
          >
            Company Name <span className="text-[#0284C7] dark:text-[#00C875]">*</span>
          </label>
          <input
            id={`${formIdPrefix}-company`}
            type="text"
            placeholder="Company Name"
            required
            aria-required="true"
            {...register("companyName")}
            className="h-[46px] w-full rounded-xl border border-[#CFE4F7] bg-white px-3.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 dark:border-[#1B3B2B] dark:bg-[#030705]/75 dark:text-white dark:placeholder:text-[#6B8777] dark:focus:border-[#00C875] dark:focus:ring-[#00C875]/30"
          />
          {errors.companyName && (
            <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-cinematic-pill group h-[46px] w-full sm:mt-[22px] bg-[#0284C7] pl-5 pr-2 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(2,132,199,0.5)] hover:bg-[#0369A1] dark:bg-[#00C875] dark:text-[#030705] dark:shadow-[0_0_28px_-6px_rgba(0,200,117,0.65)] dark:hover:bg-[#39FF88] disabled:opacity-70"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span className="flex-1 text-center">Start Free Trial</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0284C7] dark:bg-[#030705] dark:text-[#39FF88] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </>
          )}
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "mt-5 mx-auto max-w-xl flex items-start gap-2.5 rounded-xl border px-4 py-3 text-left text-sm",
            feedback.type === "success"
              ? "border-[#00C875]/45 bg-[#E6FBF1] text-[#062B18] dark:bg-[#062B18]/85 dark:text-[#A7FFC9]"
              : "border-red-300 bg-red-50 text-red-900 dark:border-red-400/45 dark:bg-red-950/80 dark:text-red-100"
          )}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#00C875] dark:text-[#39FF88] mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}
    </form>
  );
}
