import HeroSection from "@/components/sections/hero"
import AboutSection from "@/components/sections/about"
import SkillsSection from "@/components/sections/skills"
import ProjectsSection from "@/components/sections/projects"
import TestimonialsSection from "@/components/sections/testimonials"
import ExperienceSection from "@/components/sections/experience"
import EducationSection from "@/components/sections/education"
import ContactSection from "@/components/sections/contact"

/**
 * Home page: a single scrolling page. Each section owns its anchor id
 * (#home, #about, …) and reads its data from /content.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </>
  )
}
