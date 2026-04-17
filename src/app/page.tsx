import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/HeroSection";
import { Masthead } from "@/components/Masthead";
import { WorkSection } from "@/components/WorkSection";
import { Philosophy } from "@/components/Philosophy";
import { HowIWork } from "@/components/HowIWork";
import { AboutSection } from "@/components/AboutSection";
import { SprinttSection } from "@/components/SprinttSection";
import { ResourcesTeaser } from "@/components/ResourcesTeaser";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />
      <Masthead />
      <WorkSection />
      <Philosophy />
      <HowIWork />
      <AboutSection />
      <SprinttSection />
      <ResourcesTeaser />
      <ContactSection />
      <Footer />
    </main>
  );
}
