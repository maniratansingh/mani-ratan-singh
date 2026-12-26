import { Hero } from "@/components/sections/Hero";
import { WorkPreview } from "@/components/home/WorkPreview";
import { PhotographyPreview } from "@/components/home/PhotographyPreview";
import { ConnectSection } from "@/components/sections/ConnectSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkPreview />
      <PhotographyPreview />
      <ConnectSection />
    </>
  );
}
