import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "orange" | "darkBlue" | "primaryBlue" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  pill?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "darkBlue",
      size = "md",
      isLoading = false,
      pill = true,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      orange:
        "bg-[#F5B942] text-[#0C2340] hover:bg-[#D4A14A] shadow-sm focus-visible:ring-[#F5B942]",
      darkBlue:
        "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-sm focus-visible:ring-[#0284C7] dark:bg-[#0EA5E9] dark:text-[#050506] dark:hover:bg-[#38BDF8] dark:font-bold dark:focus-visible:ring-[#38BDF8]",
      primaryBlue:
        "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-sm font-bold focus-visible:ring-[#0284C7] dark:bg-[#0EA5E9] dark:text-[#050506] dark:hover:bg-[#38BDF8] dark:shadow-glow-sm dark:focus-visible:ring-[#38BDF8]",
      outline:
        "border border-[#CFE4F7] bg-white text-[#0C2340] hover:bg-[#EFF7FF] dark:border-[#27272A] dark:bg-[#121216] dark:text-white dark:hover:bg-[#232329]",
      ghost:
        "bg-transparent text-[#0E0E12] hover:bg-slate-100 dark:text-[#F4F4F5] dark:hover:bg-[#18181C]",
      danger:
        "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-9 px-4 text-xs",
      md: "h-11 px-6 text-sm",
      lg: "h-12 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] whitespace-nowrap",
          pill ? "rounded-full" : "rounded-lg",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
