"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  error?: string;
  theme?: "light" | "dark";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, theme = "light", id, type, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const isPassword = type === "password";
    const [showPassword, setShowPassword] = React.useState(false);

    const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "block text-xs font-semibold mb-1.5",
              theme === "dark" ? "text-[#A1A1AA]" : "text-[#4A6580] dark:text-[#A1A1AA]"
            )}
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={resolvedType}
            aria-invalid={Boolean(error)}
            className={cn(
              "w-full h-11 px-3.5 text-sm rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2",
              isPassword && "pr-11",
              theme === "dark"
                ? "bg-[#0D0D10]/85 border border-[#27272A] text-white placeholder:text-[#71717A] focus:border-[#38BDF8] focus:ring-[#38BDF8]/30"
                : "bg-white border border-[#CFE4F7] text-[#0C2340] placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-[#0284C7]/25 dark:bg-[#0D0D10] dark:border-[#27272A] dark:text-white dark:placeholder:text-[#71717A] dark:focus:border-[#38BDF8] dark:focus:ring-[#38BDF8]/25",
              error && "border-red-500 focus:border-red-500 focus:ring-red-200",
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              title={showPassword ? "Hide password" : "Show password"}
              className={cn(
                "absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#38BDF8]",
                theme === "dark"
                  ? "text-[#A1A1AA] hover:bg-white/10 hover:text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#232329] dark:hover:text-white"
              )}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
        {error && (
          <p
            role="alert"
            className={cn(
              "mt-1 text-xs font-medium",
              theme === "dark" ? "text-red-400" : "text-red-600 dark:text-red-400"
            )}
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
