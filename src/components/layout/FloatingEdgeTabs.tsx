import Link from "next/link";

/**
 * Right-edge floating "Log in" and "Register" vertical glass tabs
 * styled in the cinematic emerald aesthetic.
 */
export function FloatingEdgeTabs() {
  return (
    <div
      className="animate-tabs-in fixed right-0 top-[210px] z-30 hidden sm:flex flex-col gap-2"
      aria-label="Quick Account Actions"
    >
      <Link
        href="/login"
        className="edge-tab-btn flex items-center justify-center rounded-l-lg !bg-[#0C2340] backdrop-blur-md px-3 py-5 text-[12px] font-semibold tracking-[0.12em] uppercase !text-white shadow-lg border-y border-l border-[#38BDF8]/50 dark:!bg-[#18181B]/90 dark:!text-[#D4D4D8] dark:border-[#FFFFFF]/45 dark:hover:!text-[#050506] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#FFFFFF]"
      >
        <span className="edge-tab-text">Log in</span>
      </Link>
      <Link
        href="/register"
        className="edge-tab-btn flex items-center justify-center rounded-l-lg !bg-[#0284C7] backdrop-blur-md px-3 py-5 text-[12px] font-bold tracking-[0.12em] uppercase !text-white shadow-[0_6px_22px_-6px_rgba(2,132,199,0.55)] border-y border-l border-[#BAE6FD]/60 dark:!bg-[#FFFFFF]/90 dark:!text-[#050506] dark:shadow-[0_0_24px_-6px_rgba(255,255,255,0.28)] dark:border-[#D4D4D8]/50 dark:hover:!text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#FFFFFF]"
      >
        <span className="edge-tab-text">Register</span>
      </Link>
    </div>
  );
}
