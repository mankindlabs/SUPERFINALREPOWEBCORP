export const metadata = {
  title: "Mankind Research Labs Sandton - Redefining Intelligence",
  description: "Redefining Intelligence. Advancing Research. Translating Innovation.",
};

import PageIllustration from "@/components/page-illustration";
import HeroMankind from "@/components/hero-mankind";
import HQSlider from "@/components/hq-slider";
import IntroSection from "@/components/intro-section";
import DualArms from "@/components/dual-arms";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <HeroMankind />
      <HQSlider />
      <IntroSection />
      <DualArms />
    </>
  );
}
