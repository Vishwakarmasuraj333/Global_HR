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
        className="edge-tab-btn flex items-center justify-center rounded-l-lg !bg-white/95 backdrop-blur-md px-3 py-5 text-[11px] font-semibold tracking-[0.14em] uppercase !text-[#0284C7] shadow-[0_6px_22px_-6px_rgba(2,132,199,0.28)] border-y border-l border-[#BAE6FD] hover:!text-white hover:!border-[#0284C7] dark:!bg-[#0B1220]/85 dark:!text-[#7DD3FC] dark:border-[#38BDF8]/30 dark:hover:!text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#38BDF8]"
      >
        <span className="edge-tab-text">Log in</span>
      </Link>
      <Link
        href="/register"
        className="edge-tab-btn flex items-center justify-center rounded-l-lg !bg-[#0284C7] backdrop-blur-md px-3 py-5 text-[11px] font-bold tracking-[0.14em] uppercase !text-white shadow-[0_6px_22px_-6px_rgba(2,132,199,0.55)] border-y border-l border-[#BAE6FD]/70 hover:!text-white dark:!bg-gradient-to-b dark:!from-[#0EA5E9] dark:!to-[#0284C7] dark:!text-white dark:shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)] dark:border-[#38BDF8]/45 dark:hover:!text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:focus-visible:ring-[#F5B942]"
      >
        <span className="edge-tab-text">Register</span>
      </Link>
    </div>
  );
}
