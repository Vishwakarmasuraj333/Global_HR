import Image from "next/image";
import { SectionStarfield } from "@/components/three/SectionStarfield";
import { AnimatedHeroHeading, AnimatedHeroSubtitle } from "@/components/ui/AnimatedHeroText";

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
      ? "dark:from-[#18181B] dark:via-[#222228] dark:to-[#050506]"
      : accent === "charcoal"
        ? "dark:from-[#050506] dark:via-[#0D0D10] dark:to-[#18181B]"
        : "dark:from-[#050506] dark:via-[#111115] dark:to-[#18181B]";

  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#E6F3FF] via-[#EFF7FF] to-[#DFF0FF] text-[#0C2340] ${darkBg} dark:text-white py-16 sm:py-24 border-b border-[#CFE4F7] dark:border-[#27272A]/80 transition-colors duration-300`}
    >
      {image && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              priority
              quality={95}
              sizes="100vw"
              className={`object-cover ${imageClassName} opacity-100 brightness-[1.01] contrast-[1.05] saturate-[1.06] dark:opacity-100 dark:brightness-[0.88] dark:contrast-[1.06] dark:saturate-[1.08] transition-all duration-500`}
            />
          </div>
        </div>
      )}
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/30 via-transparent to-[#E6F3FF]/35 dark:from-[#050506]/28 dark:via-transparent dark:to-[#050506]/35"
        />
      )}
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_48%,rgba(255,255,255,0.46)_0%,rgba(255,255,255,0.16)_60%,transparent_100%)] dark:bg-[radial-gradient(ellipse_52%_42%_at_50%_48%,rgba(5,5,6,0.36)_0%,rgba(5,5,6,0.12)_62%,transparent_100%)]"
        />
      )}
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
        />
      )}
      {/* Living dual-theme starfield & subtle grid */}
      <SectionStarfield
        density={image ? "subtle" : "rich"}
        showGrid={!image}
        className={`text-[#38BDF8] dark:text-white ${image ? "opacity-30 dark:opacity-25" : ""}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(56,189,248,0.20)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(255,255,255,0.18)_0%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 film-grain opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-[1170px] px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7] shadow-sm dark:border-[#FFFFFF]/35 dark:bg-[#18181B]/75 dark:text-[#D4D4D8] mb-4">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0284C7] dark:bg-[#FFFFFF]"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <AnimatedHeroHeading
          text={title}
          accentWords={1}
          align="center"
          style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
        />
        <AnimatedHeroSubtitle
          text={description}
          align="center"
          startDelay={0.44}
          className="mt-4 text-sm sm:text-base max-w-2xl mx-auto"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7]/75 to-transparent dark:via-[#FFFFFF]/80"
      />
    </section>
  );
}
