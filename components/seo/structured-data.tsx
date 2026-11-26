import { skills } from "@/content/skills"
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
