"use client";

import * as React from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="menuitem"], input, select, textarea, summary, label, [data-cursor="hover"]';

/**
 * Dual-theme luxury mouse cursor follower (Desktop pointer: fine only).
 * - Light Mode: Crisp Sky-Blue (#0284C7 / #38BDF8) dot, trailing ring & hover halo
 * - Dark Mode: Luminous Emerald (#FFFFFF / #FFFFFF) dot, trailing ring & hover halo
 * Strictly pointer-events-none, keeps native OS cursor accessible, honors prefers-reduced-motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const glowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    setEnabled(true);
  }, []);

  React.useEffect(() => {
    if (!enabled) return;

    let mx = -200;
    let my = -200;
    let rx = -200;
    let ry = -200;
    let gx = -200;
    let gy = -200;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let rafId = 0;

    const updateStates = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      const glow = glowRef.current;
      if (!dot || !ring || !glow) return;

      dot.dataset.visible = visible ? "true" : "false";
      dot.dataset.hover = hovering ? "true" : "false";
      dot.dataset.pressed = pressed ? "true" : "false";

      ring.dataset.visible = visible ? "true" : "false";
      ring.dataset.hover = hovering ? "true" : "false";
      ring.dataset.pressed = pressed ? "true" : "false";

      glow.dataset.visible = visible ? "true" : "false";
      glow.dataset.hover = hovering ? "true" : "false";
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      gx += (mx - gx) * 0.085;
      gy += (my - gy) * 0.085;

      const dot = dotRef.current;
      const ring = ringRef.current;
      const glow = glowRef.current;

      if (dot) {
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${
          pressed ? 0.65 : hovering ? 1.45 : 1
        })`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${
          pressed ? 0.85 : hovering ? 1.55 : 1
        })`;
      }
      if (glow) {
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%) scale(${
          hovering ? 1.25 : 1
        })`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        rx = mx;
        ry = my;
        gx = mx;
        gy = my;
        visible = true;
      }
      const target = e.target as Element | null;
      hovering = Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      updateStates();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      updateStates();
    };

    const onUp = () => {
      pressed = false;
      updateStates();
    };

    const onLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
      updateStates();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Ambient soft cursor aura */}
      <div
        ref={glowRef}
        data-visible="false"
        data-hover="false"
        className="fixed left-0 top-0 h-56 w-56 rounded-full opacity-0 transition-opacity duration-300 data-[visible=true]:opacity-100 bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(2,132,199,0.06)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.05)_45%,transparent_72%)] blur-xl"
      />

      {/* Trailing luxury ring (expands cleanly on interactive hover) */}
      <div
        ref={ringRef}
        data-visible="false"
        data-hover="false"
        data-pressed="false"
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-[#0284C7]/60 bg-[#38BDF8]/0 opacity-0 transition-[opacity,background-color,border-color,box-shadow] duration-200 data-[visible=true]:opacity-100 data-[hover=true]:border-[#0284C7] data-[hover=true]:bg-[#38BDF8]/15 data-[hover=true]:shadow-[0_0_24px_-4px_rgba(2,132,199,0.45)] dark:border-[#FFFFFF]/65 dark:bg-[#FFFFFF]/0 dark:data-[hover=true]:border-[#FFFFFF] dark:data-[hover=true]:bg-[#FFFFFF]/20 dark:data-[hover=true]:shadow-[0_0_26px_-4px_rgba(255,255,255,0.28)]"
      />

      {/* Precision glowing center dot (fades cleanly off text on interactive hover) */}
      <div
        ref={dotRef}
        data-visible="false"
        data-hover="false"
        data-pressed="false"
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#0284C7] opacity-0 shadow-[0_0_12px_rgba(2,132,199,0.75)] transition-[opacity,background-color,box-shadow] duration-150 data-[visible=true]:data-[hover=false]:opacity-100 dark:bg-[#FFFFFF] dark:shadow-[0_0_14px_rgba(255,255,255,0.38)]"
      />
    </div>
  );
}
