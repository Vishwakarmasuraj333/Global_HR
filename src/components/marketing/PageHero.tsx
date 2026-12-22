import Image from "next/image";
import { SectionStarfield } from "@/components/three/SectionStarfield";

export function PageHero({
  eyebrow,
  title,
  description,
  accent = "dark",
  image,
  imageAlt,
  imageClassName = "object-center",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  accent?: "blue" | "dark" | "charcoal";
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
}) {
  const darkBg =
    accent === "blue"
      ? "dark:from-[#062B18] dark:via-[#0A3A21] dark:to-[#030705]"
      : accent === "charcoal"
        ? "dark:from-[#030705] dark:via-[#06140D] dark:to-[#062B18]"
        : "dark:from-[#030705] dark:via-[#071D12] dark:to-[#062B18]";

  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#E6F3FF] via-[#EFF7FF] to-[#DFF0FF] text-[#0C2340] ${darkBg} dark:text-white py-16 sm:py-24 border-b border-[#CFE4F7] dark:border-[#1B3B2B]/80 transition-colors duration-300`}
    >
      {image && (
        <Image
          src={image}
          alt={imageAlt ?? title}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${imageClassName} opacity-70 dark:opacity-55`}
        />
      )}
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_72%_at_50%_50%,rgba(240,247,255,0.92)_0%,rgba(230,243,255,0.62)_55%,rgba(230,243,255,0.18)_100%)] dark:bg-[radial-gradient(ellipse_58%_72%_at_50%_50%,rgba(3,7,5,0.88)_0%,rgba(6,20,13,0.62)_55%,rgba(3,7,5,0.28)_100%)]"
        />
      )}
      {/* Living dual-theme starfield & subtle grid */}
      <SectionStarfield
        density={image ? "subtle" : "rich"}
        showGrid
        className={`text-[#38BDF8] dark:text-[#39FF88] ${image ? "opacity-55" : ""}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(56,189,248,0.20)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(0,200,117,0.18)_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-30"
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#39FF88]/80"
      />
    </section>
  );
}
