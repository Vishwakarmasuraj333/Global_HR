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
        "inline-flex h-9 items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-white/90 text-[#0284C7] transition-all duration-200 hover:border-[#0284C7] hover:bg-[#E0F2FE] hover:text-[#0C2340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:border-[#1B3B2B] dark:bg-[#0A1B12] dark:text-[#A7FFC9] dark:hover:border-[#39FF88]/60 dark:hover:bg-[#133122] dark:hover:text-white dark:focus-visible:ring-[#00C875]",
        showLabel ? "px-3.5 text-xs font-semibold" : "w-9",
        className
      )}
    >
      {activeDark ? (
        <Sun className="h-4 w-4 text-[#39FF88] transition-transform duration-200" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#0284C7] transition-transform duration-200" aria-hidden="true" />
      )}
      {showLabel && <span>{activeDark ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  );
}
