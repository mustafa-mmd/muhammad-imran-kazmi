import { AboutSection } from "./components/AboutSection";
import { AwardsSection } from "./components/AwardsSection";
import { ContactSection } from "./components/ContactSection";
import { EducationCertsSection } from "./components/EducationCertsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { MotionProvider } from "./components/MotionProvider";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { ResearchSection } from "./components/ResearchSection";
import { TalksSection } from "./components/TalksSection";
import { ThemeProvider } from "./components/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text-main)]">
          {/* Subtle lab grid & noise backdrop */}
          <div
            aria-hidden="true"
            className="bg-lab-grid pointer-events-none fixed inset-0 z-0 opacity-80"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none fixed inset-0 z-0"
          />

          <Preloader />
          <Navbar />

          <main className="relative z-10">
            <HeroSection />
            <MarqueeStrip />
            <AboutSection />
            <ExpertiseSection />
            <ExperienceSection />
            <ResearchSection />
            <TalksSection />
            <EducationCertsSection />
            <AwardsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </MotionProvider>
    </ThemeProvider>
  );
}
