import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { PowerfulSection } from "@/components/home/PowerfulSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { TrialSection } from "@/components/home/TrialSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <PowerfulSection />
      <ProductShowcaseSection />
      <TrialSection />
    </>
  );
}
