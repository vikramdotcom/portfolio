import { Quote, Star } from "lucide-react"
import { testimonials } from "@/content/testimonials"
import type { Testimonial } from "@/lib/types"
import { Reveal } from "@/components/shared/reveal"

function TestimonialCard({ review, hidden }: { review: Testimonial; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="relative mr-6 w-80 shrink-0 rounded-2xl border border-border bg-card/50 p-6 shadow-xl backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
    >
      <Quote className="absolute right-4 top-4 h-5 w-5 text-primary/20" aria-hidden="true" />
      <div className="mb-4 flex flex-col items-center text-center">
        <div
          className="mb-3 h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg"
          aria-hidden="true"
        />
        <figcaption className="mb-2 text-lg font-semibold text-foreground">
          {review.name}
          {(review.role || review.company) && (
            <span className="block text-sm font-normal text-muted-foreground">
              {[review.role, review.company].filter(Boolean).join(", ")}
            </span>
          )}
        </figcaption>
        <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
          ))}
        </div>
      </div>
      <blockquote className="text-center text-sm italic leading-relaxed text-foreground/80">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
    </figure>
  )
}

/**
 * Infinite testimonial marquee in pure CSS: the list is rendered twice and shifted by half its width.
 * It pauses on hover/focus, and becomes a normal scrollable row for visitors who prefer reduced motion.
 */
export default function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="overflow-hidden bg-background py-16">
      <Reveal className="mx-auto mb-12 max-w-3xl px-4 text-center sm:px-6">
        <h2 id="testimonials-title" className="mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
          What{" "}
          <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Clients Say
          </span>
        </h2>
        <p className="text-lg text-foreground/80">
          Don&apos;t just take my word for it. Here&apos;s what clients say about working together.
        </p>
      </Reveal>

      <div className="relative">
        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent motion-reduce:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent motion-reduce:hidden"
          aria-hidden="true"
        />

        <div
          tabIndex={0}
          role="region"
          aria-label="Client testimonials"
          className="group overflow-x-hidden focus-visible:outline-none motion-reduce:overflow-x-auto motion-reduce:px-6"
        >
          <div className="flex w-max motion-safe:animate-marquee motion-safe:group-focus-within:[animation-play-state:paused] motion-safe:group-hover:[animation-play-state:paused]">
            {testimonials.map((review) => (
              <TestimonialCard key={review.name} review={review} />
            ))}
            {/* Second copy for the seamless loop; hidden from screen readers and when motion is reduced. */}
            {testimonials.map((review) => (
              <div key={`${review.name}-copy`} className="motion-reduce:hidden">
                <TestimonialCard review={review} hidden />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
