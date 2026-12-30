import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionStarfield } from "@/components/three/SectionStarfield";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#EAF4FF] dark:bg-[#050811]">
      <Header />
      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center px-4 py-14 sm:py-20 overflow-hidden bg-[#E6F3FF] dark:bg-[#050811]"
      >
        {/* Atmospheric office image blended under blue-gold lighting */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/hero-bg.jpg"
              alt=""
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-center opacity-60 brightness-[1.02] contrast-[1.05] saturate-[1.04] dark:opacity-[0.22] dark:brightness-[0.65] dark:contrast-[1.12] dark:saturate-[0.75] transition-all duration-500"
            />
          </div>
        </div>
        {/* Volumetric midnight blue + restrained gold lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/78 via-[#F0F7FF]/55 to-[#E6F3FF]/88 dark:from-[#04070F]/82 dark:via-[#060C1A]/62 dark:to-[#050506]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_25%_40%,rgba(56,189,248,0.22)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_55%_at_24%_42%,rgba(14,165,233,0.22)_0%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_78%_55%,rgba(245,185,66,0.10)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_48%_52%_at_78%_58%,rgba(245,185,66,0.14)_0%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-[#38BDF8]/[0.04] blur-2xl"
        />
        <SectionStarfield
          density="rich"
          variant="horizon"
          showGrid={false}
          className="text-[#38BDF8] dark:text-[#BAE6FD] opacity-45 dark:opacity-60"
        />

        {/* Elevated foreground auth card */}
        <div className="relative z-10 w-full flex justify-center animate-auth-card-in">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
