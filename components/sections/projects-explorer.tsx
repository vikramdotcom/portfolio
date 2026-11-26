"use client"

import { useState } from "react"
import type { Project, ProjectCategory } from "@/lib/types"
import { cn } from "@/lib/utils"
import { ProjectCard } from "@/components/shared/project-card"

type Filter = "All" | ProjectCategory

/** All projects with category filter chips (used on /projects). */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All")
  const categories: Filter[] = ["All", ...Array.from(new Set(projects.map((p) => p.category)))]
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((category) => {
          const count = category === "All" ? projects.length : projects.filter((p) => p.category === category).length
          const active = filter === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={active}
              className={cn(
                "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card/50 text-foreground/80 hover:border-primary/50 hover:text-foreground",
              )}
            >
              {category} <span className={active ? undefined : "text-muted-foreground"}>({count})</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {filter === "All" ? "" : filter} projects
      </p>

      <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  )
}
