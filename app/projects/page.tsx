import type { Metadata } from "next"
import { Code2 } from "lucide-react"
import { projects } from "@/content/projects"
import { site } from "@/content/site"
import { SectionHeading } from "@/components/shared/section-heading"
import { ProjectsExplorer } from "@/components/sections/projects-explorer"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web development and AI projects by Vikram Singh: e-commerce platforms, web apps, websites and AI agents built with Next.js, React, TypeScript and Python.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects | ${site.name}`,
    description: "E-commerce platforms, web apps, websites and AI agents.",
    url: "/projects",
    type: "website",
  },
}

export default function ProjectsPage() {
  return (
    <section aria-labelledby="all-projects-title" className="bg-background px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="all-projects-title"
          as="h1"
          title="All Projects"
          icon={Code2}
          description="Filter by type, or open a project to see the details."
        />
        <ProjectsExplorer projects={projects} />
      </div>
    </section>
  )
}
