"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({
  className,
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const { isDark, toggleTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const activeDark = mounted ? isDark : false;
  const label = activeDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 text-[#0284C7] transition-all duration-200 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0C2340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:border-[#27272A] dark:bg-[#121216] dark:text-[#D4D4D8] dark:hover:border-[#FFFFFF]/60 dark:hover:bg-[#232329] dark:hover:text-white dark:focus-visible:ring-[#FFFFFF]",
        showLabel ? "px-3.5 text-xs font-semibold" : "w-9",
        className
      )}
    >
      {activeDark ? (
        <Sun className="h-4 w-4 text-[#FFFFFF] transition-transform duration-200" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#0284C7] transition-transform duration-200" aria-hidden="true" />
      )}
      {showLabel && <span>{activeDark ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  );
}
