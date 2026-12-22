import { SectionStarfield } from "@/components/three/SectionStarfield";

export function PageHero({
  eyebrow,
  title,
  description,
  accent = "dark",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  accent?: "blue" | "dark" | "charcoal";
}) {
  const darkBg =
    accent === "blue"
      ? "dark:from-[#062B18] dark:via-[#0A3A21] dark:to-[#030705]"
      : accent === "charcoal"
        ? "dark:from-[#030705] dark:via-[#06140D] dark:to-[#062B18]"
        : "dark:from-[#030705] dark:via-[#071D12] dark:to-[#062B18]";

  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#E6F3FF] via-[#EFF7FF] to-[#DFF0FF] text-[#0C2340] ${darkBg} dark:text-white py-16 sm:py-20 border-b border-[#CFE4F7] dark:border-[#1B3B2B]/80 transition-colors duration-300`}
    >
      {/* Living dual-theme starfield & subtle grid */}
      <SectionStarfield
        density="rich"
        showGrid
        className="text-[#38BDF8] dark:text-[#39FF88]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(56,189,248,0.28)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(0,200,117,0.22)_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] shadow-sm dark:border-[#00C875]/35 dark:bg-[#062B18]/75 dark:text-[#A7FFC9] mb-4">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-[#39FF88]"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h1
          className="font-heading font-bold tracking-[-0.025em] text-[#0C2340] dark:text-white leading-[1.1] dark:text-emerald-glow"
          style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
        >
          {title}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#4A6580] dark:text-[#A3B5AA] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
