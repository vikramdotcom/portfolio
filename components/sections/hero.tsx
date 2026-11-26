import Image from "next/image"
import { ArrowRight, Download, MapPin } from "lucide-react"
import { stats } from "@/content/about"
import { site, socials } from "@/content/site"
import { icons } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import { RotatingText } from "@/components/shared/rotating-text"

const heroSocials = socials.filter((social) => social.featured)
const trustStats = stats.filter((stat) => stat.hero)

/** CSS-only entrance animation (tailwindcss-animate) so the headline paints immediately for LCP. */
const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 fill-mode-both"

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-background px-4 pb-16 pt-24 sm:px-6 lg:px-8"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Copy */}
        <div className="order-2 space-y-8 text-center lg:order-1 lg:text-left">
          {site.availability.available && (
            <p
              className={`${enter} inline-flex items-center rounded-full border border-green-600/30 bg-green-600/10 px-4 py-1.5 text-sm font-medium text-green-800 dark:text-green-300`}
            >
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500 motion-safe:animate-pulse" aria-hidden="true" />
              {site.availability.label}
            </p>
          )}

          <div className={`${enter} space-y-4 delay-100`}>
            <p className="text-lg font-medium text-muted-foreground">
              Hi, I&apos;m <span className="font-semibold text-foreground">{site.name}</span>
              <span aria-hidden="true"> · </span>
              <RotatingText items={site.hero.roles} className="font-semibold text-brand" />
            </p>
            <h1
              id="hero-title"
              className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {site.hero.headline}
            </h1>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              {site.hero.subheadline}
            </p>
          </div>

          {/* Calls to action: one primary, one secondary, one quiet link */}
          <div className={`${enter} flex flex-col items-center gap-4 delay-200 sm:flex-row lg:justify-start`}>
            <Button
              asChild
              className="h-12 w-full rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/25 sm:w-auto"
            >
              <a href="#contact" data-track="cta_start_project" data-track-label="hero">
                Start a Project
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 w-full rounded-full border-2 border-primary bg-transparent px-8 text-base font-semibold text-brand hover:bg-primary hover:text-primary-foreground sm:w-auto"
            >
              <a href="#projects">See My Work</a>
            </Button>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </div>

          {/* Trust strip */}
          <dl
            className={`${enter} flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-border pt-6 delay-300 lg:justify-start`}
          >
            {trustStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="text-2xl font-bold text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <ul className={`${enter} flex justify-center gap-2 delay-500 lg:justify-start`} aria-label="Social profiles">
            {heroSocials.map((social) => {
              const Icon = icons[social.icon]
              return (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-brand"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Portrait */}
        {/* No entrance animation here: on phones this image is the largest element (LCP). */}
        <div className="relative order-1 mx-auto lg:order-2">
          <div className="relative h-48 w-48 sm:h-72 sm:w-72 lg:h-[420px] lg:w-[420px]">
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-purple-800/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-primary/30 shadow-2xl">
              <Image
                src={site.image}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(max-width: 640px) 192px, (max-width: 1024px) 288px, 420px"
                className="object-cover"
              />
            </div>
          </div>
          <p className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card/90 px-4 py-2 text-sm text-foreground/80 shadow-lg backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
            {site.hero.remoteNote}
          </p>
        </div>
      </div>
    </section>
  )
}
