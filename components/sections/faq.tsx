import { ChevronDown, HelpCircle } from "lucide-react"
import { faq } from "@/content/faq"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

/** Native <details> accordion: keyboard and screen-reader friendly with zero JavaScript. */
export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-card/30 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="faq-title"
          title="Frequently Asked Questions"
          icon={HelpCircle}
          description="Quick answers to what clients usually ask before we start."
        />

        <Reveal className="space-y-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-border bg-background/60 transition-colors open:border-primary/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 font-medium text-foreground hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
