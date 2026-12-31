import { AboutSection } from "@/components/AboutSection";
import { ChastenSection } from "@/components/chasten/ChastenSection";
import { ContactSection } from "@/components/ContactSection";
import { DemoSection } from "@/components/DemoSection";
import { HeroSection } from "@/components/HeroSection";
import { PageShell } from "@/components/PageShell";
import { ResourcesTeaser } from "@/components/ResourcesTeaser";
import { SprinttSection } from "@/components/SprinttSection";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <PageShell>
      <HeroSection />
      <SprinttSection />
      <WorkSection />
      <DemoSection />
      <ChastenSection />
      <AboutSection />
      <ResourcesTeaser />
      <ContactSection />
    </PageShell>
  );
}
