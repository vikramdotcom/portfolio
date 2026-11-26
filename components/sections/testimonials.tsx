"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Star } from "lucide-react"
import { testimonials } from "@/content/testimonials"

const reviews = testimonials

const ClientReviews = () => {
  // Duplicate reviews for seamless infinite scroll
  const duplicatedReviews = [...reviews, ...reviews]
  const reduceMotion = useReducedMotion()

  const ProfileShape = () => {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-700 text-lg font-bold text-foreground shadow-lg"></div>
    )
  }

  const StarRating = () => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="overflow-hidden bg-background py-16">
      <div className="container mx-auto mb-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.h2
            id="testimonials-title"
            className="mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            What{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Clients Say
            </span>
          </motion.h2>
          <motion.p
            className="mx-auto max-w-2xl text-lg text-foreground/80"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Don't just take my word for it. Here's what my clients have to say about working with me.
          </motion.p>
        </div>
      </div>

      {/* Scrolling Reviews */}
      <div className="relative">
        {/* Gradient overlays for smooth fade effect */}
        <div
          className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent"
          aria-hidden="true"
        ></div>
        <div
          className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent"
          aria-hidden="true"
        ></div>

        {/* The list is rendered twice and shifted by exactly half its width for a seamless loop.
            With reduced motion it becomes a normal horizontally scrollable row. */}
        <motion.div
          className={reduceMotion ? "flex overflow-x-auto px-6" : "flex w-max"}
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {(reduceMotion ? reviews : duplicatedReviews).map((review, index) => (
            <motion.figure
              key={`${review.name}-${index}`}
              aria-hidden={index >= reviews.length || undefined}
              className="relative mr-6 w-80 flex-shrink-0 rounded-2xl border border-border bg-card/50 p-6 shadow-xl backdrop-blur-sm"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Profile and Name */}
              <div className="mb-4 flex flex-col items-center">
                <div className="mb-3 flex justify-center">
                  <ProfileShape />
                </div>
                <div className="text-center">
                  <div className="mb-3 flex items-center justify-center gap-2">
                    <h3 className="text-lg font-semibold text-foreground">{review.name}</h3>
                    <div className="relative">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500">
                        <svg className="h-3 w-3 fill-current text-foreground" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <StarRating />
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <blockquote className="text-center text-sm italic leading-relaxed text-foreground/80">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              {/* Decorative elements */}
              <div className="absolute right-4 top-4 text-primary/20" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ClientReviews
