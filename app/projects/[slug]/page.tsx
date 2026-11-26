import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle, ExternalLink, Github } from "lucide-react"
import { projects } from "@/content/projects"
import { site } from "@/content/site"
import { Button } from "@/components/ui/button"
import { ProjectStructuredData } from "@/components/seo/structured-data"

type Params = Promise<{ slug: string }>

const getProject = (slug: string) => projects.find((project) => project.slug === slug)

/** Pre-render one page per project at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.title }],
      type: "article",
    },
  }
}

export default async function ProjectPage({ params }: { params: Params }) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const { caseStudy } = project

  const facts = [
    { label: "Type", value: project.category },
    { label: "Date", value: project.date },
    caseStudy?.client && { label: "Client", value: caseStudy.client },
    caseStudy?.role && { label: "Role", value: caseStudy.role },
    caseStudy?.duration && { label: "Duration", value: caseStudy.duration },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact))

  return (
    <article className="bg-background px-4 pb-20 pt-28 sm:px-6">
      <ProjectStructuredData project={project} />
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand">{project.category}</p>
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">{project.title}</h1>
          <p className="text-lg leading-relaxed text-foreground/80">{project.description}</p>
        </header>

        <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl border border-border">
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        <div className="grid gap-10 md:grid-cols-[1fr_16rem]">
          <div className="space-y-8">
            {caseStudy ? (
              <>
                <section>
                  <h2 className="mb-3 text-2xl font-semibold text-foreground">The challenge</h2>
                  <p className="leading-relaxed text-foreground/80">{caseStudy.problem}</p>
                </section>
                <section>
                  <h2 className="mb-3 text-2xl font-semibold text-foreground">The solution</h2>
                  <p className="leading-relaxed text-foreground/80">{caseStudy.solution}</p>
                </section>
                {caseStudy.results && caseStudy.results.length > 0 && (
                  <section>
                    <h2 className="mb-3 text-2xl font-semibold text-foreground">Results</h2>
                    <ul className="space-y-2">
                      {caseStudy.results.map((result) => (
                        <li key={result} className="flex items-start gap-2 text-foreground/80">
                          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            ) : (
              <section>
                <h2 className="mb-3 text-2xl font-semibold text-foreground">About this project</h2>
                <p className="leading-relaxed text-foreground/80">{project.description}</p>
              </section>
            )}

            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
              <h2 className="mb-2 text-xl font-semibold text-foreground">Want something similar?</h2>
              <p className="mb-4 text-muted-foreground">
                Tell me about your project and I&apos;ll reply with a plan and a fixed-price quote.
              </p>
              <Button asChild className="rounded-full px-6">
                <Link href="/#contact" data-track="cta_start_project" data-track-label={`case-study:${project.slug}`}>
                  Start a Project
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <aside className="space-y-6">
            <dl className="space-y-4 rounded-2xl border border-border bg-card/50 p-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
                  <dd className="text-foreground">{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tech</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech} className="rounded-md bg-muted/50 px-2 py-1 text-sm text-brand">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3">
              {project.links.live && (
                <Button asChild className="rounded-full">
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.links.github && (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-border bg-transparent text-foreground/80 hover:bg-muted hover:text-foreground"
                >
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github aria-hidden="true" />
                    Source Code
                  </a>
                </Button>
              )}
            </div>
          </aside>
        </div>

        {next && next.slug !== project.slug && (
          <nav aria-label="Next project" className="mt-16 border-t border-border pt-8">
            <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-4">
              <span>
                <span className="block text-sm text-muted-foreground">Next project</span>
                <span className="text-xl font-semibold text-foreground group-hover:text-brand">{next.title}</span>
              </span>
              <ArrowRight
                className="h-6 w-6 text-brand transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </nav>
        )}
      </div>
    </article>
  )
}
