import { site } from "@/content/site"
import { FaqStructuredData, ProfessionalServiceStructuredData } from "@/components/seo/structured-data"
import HeroSection from "@/components/sections/hero"
import ServicesSection from "@/components/sections/services"
import ProcessSection from "@/components/sections/process"
import ProjectsSection from "@/components/sections/projects"
import TestimonialsSection from "@/components/sections/testimonials"
import PricingSection from "@/components/sections/pricing"
import AboutSection from "@/components/sections/about"
import SkillsSection from "@/components/sections/skills"
import ExperienceSection from "@/components/sections/experience"
import EducationSection from "@/components/sections/education"
import FaqSection from "@/components/sections/faq"
import ContactSection from "@/components/sections/contact"

/**
 * Home page, ordered like a sales conversation:
 * offer → services → how it works → proof → price → who I am → objections → contact.
 * Each section owns its anchor id and reads its data from /content.
 */
export default function HomePage() {
  return (
    <>
      <ProfessionalServiceStructuredData />
      <FaqStructuredData />
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      {site.sections.testimonials && <TestimonialsSection />}
      {site.sections.pricing && <PricingSection />}
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <FaqSection />
      <ContactSection />
    </>
  )
}
