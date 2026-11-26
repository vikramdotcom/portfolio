import { ArrowRight, Check, Clock, Layers } from "lucide-react"
import { services } from "@/content/services"
import { icons } from "@/lib/icons"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-background px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="services-title"
          title="How I Can Help"
          icon={Layers}
          description="From a single landing page to a full product with AI built in, here's what you can hire me for."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <li key={service.id}>
                <Reveal className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-brand">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">{service.title}</h3>
                    <p className="mb-4 text-muted-foreground">{service.description}</p>

                    <ul className="mb-6 space-y-2 text-sm text-foreground/80">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm">
                      <span className="font-semibold text-foreground">{service.startingPrice ?? "Custom quote"}</span>
                      {service.timeline && (
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" aria-hidden="true" />
                          {service.timeline}
                        </span>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}

          {/* Catch-all card for anything not listed */}
          <li>
            <Reveal className="h-full">
              <a
                href="#contact"
                data-track="cta_custom_project"
                className="group flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 p-6 text-center transition-colors hover:border-primary hover:bg-primary/10"
              >
                <h3 className="mb-2 text-xl font-semibold text-foreground">Something else in mind?</h3>
                <p className="mb-4 text-muted-foreground">
                  Tell me about your idea and I&apos;ll suggest the best approach.
                </p>
                <span className="inline-flex items-center justify-center gap-2 font-semibold text-brand">
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
