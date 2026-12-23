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
    <div className="flex min-h-screen flex-col bg-[#EAF4FF] dark:bg-[#050506]">
      <Header />
      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center px-4 py-14 sm:py-20 overflow-hidden bg-[#E6F3FF] dark:bg-[#050506]"
      >
        {/* Crystal-clear animated real desk & Global HR laptop background matching Home hero */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-hero-ken-burns relative h-full w-full will-change-transform">
            <Image
              src="/images/hero-bg.jpg"
              alt=""
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-center opacity-100 brightness-[1.01] contrast-[1.05] saturate-[1.06] dark:opacity-100 dark:brightness-[0.86] dark:contrast-[1.06] dark:saturate-[1.08] transition-all duration-500"
            />
          </div>
        </div>
        {/* Ultra-light clean edge veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E6F3FF]/30 via-transparent to-[#E6F3FF]/35 dark:from-[#050506]/26 dark:via-transparent dark:to-[#050506]/34"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-hero-sheen absolute -inset-y-16 -left-1/3 w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent dark:via-white/[0.04] blur-2xl"
        />
        <SectionStarfield density="subtle" showGrid={false} className="text-[#38BDF8] dark:text-white opacity-30 dark:opacity-25" />

        {/* Elevated foreground auth card */}
        <div className="relative z-10 w-full flex justify-center animate-auth-card-in">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
