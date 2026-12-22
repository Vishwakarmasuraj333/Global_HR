import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionStarfield } from "@/components/three/SectionStarfield";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#EAF4FF] dark:bg-[#030705]">
      <Header />
      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center px-4 py-14 sm:py-20 overflow-hidden bg-gradient-to-b from-[#EAF4FF] via-[#F2F8FF] to-[#E2F0FF] dark:bg-none dark:bg-[#030705]"
      >
        {/* Atmospheric lighting + moving starfield (Sky in Light Mode, Emerald in Dark Mode) */}
        <SectionStarfield density="rich" showGrid className="text-[#38BDF8] dark:text-[#39FF88]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_50%_40%,rgba(56,189,248,0.18)_0%,rgba(224,242,254,0.35)_45%,transparent_82%)] dark:bg-[radial-gradient(ellipse_65%_60%_at_50%_40%,rgba(0,200,117,0.20)_0%,rgba(6,43,24,0.20)_42%,#030705_82%)]" />
          <div className="animate-auth-orb-a absolute -top-24 -left-24 h-80 w-80 sm:h-[440px] sm:w-[440px] rounded-full bg-[#38BDF8]/25 blur-[110px] dark:bg-[#00C875]/22" />
          <div className="animate-auth-orb-b absolute -bottom-28 -right-24 h-80 w-80 sm:h-[460px] sm:w-[460px] rounded-full bg-[#0284C7]/18 blur-[120px] dark:bg-[#39FF88]/16" />
        </div>

        {/* Elevated foreground auth card */}
        <div className="relative z-10 w-full flex justify-center animate-auth-card-in">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
