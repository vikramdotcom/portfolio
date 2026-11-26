import { faq } from "@/content/faq"
import { services } from "@/content/services"
import { skills } from "@/content/skills"
import type { Project } from "@/lib/types"
import { site, socials } from "@/content/site"

/** Renders a JSON-LD block. `<` is escaped so content can never close the script tag. */
function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

export function PersonStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: site.name,
        url: site.url,
        image: `${site.url}${site.image}`,
        jobTitle: site.role,
        description: site.description,
        email: site.email,
        sameAs: socials.map((social) => social.href),
        knowsAbout: [...skills.filter((skill) => skill.core).map((skill) => skill.name), "Agentic AI"],
        alumniOf: {
          "@type": "Organization",
          name: "Governor Sindh Initiative for GenAI, Web3, and Metaverse",
        },
      }}
    />
  )
}

export function WebsiteStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: `${site.name} Portfolio`,
        url: site.url,
        description: site.description,
        author: { "@type": "Person", name: site.name },
      }}
    />
  )
}

/** The freelance business: what's offered and where. Built from content/services.ts. */
export function ProfessionalServiceStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: `${site.name} – Web & AI Development`,
        url: site.url,
        image: `${site.url}${site.image}`,
        email: site.email,
        description: site.hero.subheadline,
        founder: { "@type": "Person", name: site.name },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title, description: service.description },
          })),
        },
      }}
    />
  )
}

/** FAQ answers from content/faq.ts. */
export function FaqStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}
    />
  )
}

/** A single portfolio project, for /projects/[slug]. */
export function ProjectStructuredData({ project }: { project: Project }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: `${site.url}/projects/${project.slug}`,
        image: `${site.url}${project.image}`,
        genre: project.category,
        keywords: project.tech.join(", "),
        creator: { "@type": "Person", name: site.name, url: site.url },
        ...(project.links.live && { sameAs: project.links.live }),
      }}
    />
  )
}
