import { Workflow } from "lucide-react"
import { processSteps } from "@/content/services"
import { icons } from "@/lib/icons"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export default function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-card/30 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="process-title"
          title="How We'll Work Together"
          icon={Workflow}
          description="A simple, transparent process so you always know what's happening and what comes next."
        />

        <Reveal>
          <ol className="grid gap-6 md:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = icons[step.icon]
              return (
                <li key={step.title} className="relative text-center">
                  {/* Connector line between steps on wide screens */}
                  {index < processSteps.length - 1 && (
                    <div
                      className="absolute left-1/2 top-7 hidden h-0.5 w-full bg-gradient-to-r from-primary/60 to-primary/10 md:block"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand">Step {index + 1}</p>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
