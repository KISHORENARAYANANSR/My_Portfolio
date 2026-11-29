import { CockpitProvider } from "@/components/CockpitProvider";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { InternshipsSection } from "@/components/InternshipsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <CockpitProvider>
      <main id="main-content" className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <InternshipsSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </CockpitProvider>
  );
}
