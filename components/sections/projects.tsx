import Image from "next/image"
import { Calendar, Code2, ExternalLink, Github } from "lucide-react"
import { projects } from "@/content/projects"
import { getSocial } from "@/content/site"
import type { Project } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group h-full border border-border bg-card/50 transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          {project.category}
        </span>
      </div>

      <CardHeader className="pb-4">
        <div className="mb-2 flex items-center justify-between gap-4">
          <CardTitle className="text-xl font-bold text-foreground transition-colors group-hover:text-brand">
            <h3>{project.title}</h3>
          </CardTitle>
          <div className="flex shrink-0 items-center text-sm text-muted-foreground">
            <Calendar className="mr-1 h-4 w-4" aria-hidden="true" />
            {project.date}
          </div>
        </div>
        <p className="leading-relaxed text-foreground/80">{project.description}</p>
      </CardHeader>

      <CardContent className="pt-0">
        <ul className="mb-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-lg border border-border bg-muted/50 px-3 py-1 text-sm text-brand">
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          {project.links.live && (
            <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            </Button>
          )}
          {project.links.github && (
            <Button
              asChild
              variant="outline"
              className="flex-1 border-border bg-transparent text-foreground/80 hover:bg-muted hover:text-foreground"
            >
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                Source Code
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function ProjectsSection() {
  const github = getSocial("GitHub")

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-background px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="projects-title"
          title="Featured Projects"
          icon={Code2}
          description="A collection of projects showcasing my skills in modern web development, from e-commerce platforms to productivity tools."
        />

        <ul className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <Reveal className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        {github && (
          <div className="mt-12 text-center">
            <p className="mb-6 text-muted-foreground">Want to see more of my work?</p>
            <Button asChild className="bg-primary px-8 py-3 text-primary-foreground hover:bg-primary/90">
              <a href={github.href} target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" aria-hidden="true" />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
