"use client";

import * as React from "react";

export function PageScrollProgress() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(next);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
    >
      <div
        className="h-full bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#0EA5E9] shadow-[0_0_10px_rgba(56,189,248,0.55)] dark:from-[#18181B] dark:via-[#FFFFFF] dark:to-[#FFFFFF] dark:shadow-[0_0_12px_rgba(255,255,255,0.38)] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
