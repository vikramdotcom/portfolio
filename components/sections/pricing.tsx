import { Check, Tag } from "lucide-react"
import { packages } from "@/content/services"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export default function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-background px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="pricing-title"
          title="Packages"
          icon={Tag}
          description="Every project gets a fixed-price proposal. These packages show what's typically included."
        />

        <ul className="grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <li key={pkg.name}>
              <Reveal className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border bg-card/50 p-8",
                    pkg.highlighted ? "border-2 border-primary shadow-2xl shadow-primary/20" : "border-border",
                  )}
                >
                  {pkg.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold text-foreground">{pkg.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{pkg.bestFor}</p>
                  {pkg.price ? (
                    <p className="my-6 text-4xl font-bold text-foreground">{pkg.price}</p>
                  ) : (
                    <p className="my-6 text-lg font-semibold text-brand">Custom quote</p>
                  )}

                  <ul className="mb-8 space-y-3 text-sm text-foreground/80">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant={pkg.highlighted ? "default" : "outline"}
                    className={cn(
                      "mt-auto h-11 rounded-full",
                      !pkg.highlighted &&
                        "border-primary bg-transparent text-brand hover:bg-primary hover:text-primary-foreground",
                    )}
                  >
                    <a href="#contact" data-package={pkg.name} data-track="cta_package" data-track-label={pkg.name}>
                      Get a {pkg.name} quote
                    </a>
                  </Button>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
