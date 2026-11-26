import Link from "next/link"
import { ArrowRight, Code2, Github } from "lucide-react"
import { projects } from "@/content/projects"
import { getSocial } from "@/content/site"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/shared/project-card"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

/** Home-page projects: featured work, linking to the full /projects page. */
export default function ProjectsSection() {
  const featured = projects.filter((project) => project.featured)
  const github = getSocial("GitHub")

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-background px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-title"
          title="Selected Work"
          icon={Code2}
          description="A few recent projects, from e-commerce platforms to AI agents."
        />

        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {featured.map((project) => (
            <li key={project.slug}>
              <Reveal className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild className="h-11 rounded-full px-6">
            <Link href="/projects">
              View all {projects.length} projects
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {github && (
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-border bg-transparent px-6 text-foreground/80 hover:bg-muted hover:text-foreground"
            >
              <a href={github.href} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                More on GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
