import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, ExternalLink, Github } from "lucide-react"
import type { Project } from "@/lib/types"
import { Button } from "@/components/ui/button"

/** Project summary card used on the home page and the /projects page. */
export function ProjectCard({
  project,
  headingLevel: Heading = "h3",
}: {
  project: Project
  /** "h2" when the card sits directly under the page's h1 (the /projects page). */
  headingLevel?: "h2" | "h3"
}) {
  const detailsHref = `/projects/${project.slug}`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/50 transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
      <Link href={detailsHref} className="relative block h-52 overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          {project.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-4">
          <Heading className="text-xl font-bold text-foreground">
            <Link
              href={detailsHref}
              className="hover:text-brand"
              data-track="project_opened"
              data-track-label={project.slug}
            >
              {project.title}
            </Link>
          </Heading>
          <span className="flex shrink-0 items-center text-sm text-muted-foreground">
            <Calendar className="mr-1 h-4 w-4" aria-hidden="true" />
            {project.date}
          </span>
        </div>
        <p className="mb-4 line-clamp-3 leading-relaxed text-foreground/80">{project.description}</p>

        <ul className="mb-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-lg border border-border bg-muted/50 px-3 py-1 text-sm text-brand">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3">
          {project.links.live && (
            <Button asChild size="sm" className="rounded-full px-4">
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" />
                Live Demo
              </a>
            </Button>
          )}
          {project.links.github && (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="rounded-full border-border bg-transparent px-4 text-foreground/80 hover:bg-muted hover:text-foreground"
            >
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                Code
              </a>
            </Button>
          )}
          <Link
            href={detailsHref}
            className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
            aria-label={`View details for ${project.title}`}
          >
            Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
