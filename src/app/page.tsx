import { AiBanner } from "@/components/layout/ai-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { HomeNav } from "@/components/layout/site-nav";
import { AboutSection } from "@/components/sections/about-section";
import { AiProjectsSection } from "@/components/sections/ai-projects-section";
import { AiWorkflowSection } from "@/components/sections/ai-workflow-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OpenSourceSection } from "@/components/sections/open-source-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";

// Both readings (iOS and AI platform) are rendered; html[data-mode] hides the other one.
export default function Home() {
  return (
    <>
      <HomeNav />
      <AiBanner />
      <main id="main">
        <span id="top" />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <AiProjectsSection />
        <AiWorkflowSection />
        <ExperienceSection />
        <SkillsSection />
        <OpenSourceSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
