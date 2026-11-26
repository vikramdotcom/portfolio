import { Award, Briefcase, Code2, ExternalLink, MapPin, Sparkles, Target } from "lucide-react"
import { about, specializations, stats } from "@/content/about"
import { getSocial, site } from "@/content/site"
import { icons } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import { Emphasis } from "@/components/shared/emphasis"
import { Reveal } from "@/components/shared/reveal"

const panel =
  "rounded-2xl border border-border bg-card/30 backdrop-blur-sm transition-all duration-300 hover:border-primary/50"
const ctaPanel =
  "rounded-2xl border border-primary/30 bg-gradient-to-br from-purple-600/20 to-purple-800/20 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50"

function ExternalCta({ title, label, href, note }: { title: string; label: string; href: string; note: string }) {
  return (
    <div className={ctaPanel}>
      <h3 className="mb-4 text-center text-lg font-bold">{title}</h3>
      <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
          <ExternalLink aria-hidden="true" />
        </a>
      </Button>
      <p className="mt-4 text-center text-xs text-muted-foreground">{note}</p>
    </div>
  )
}

export default function AboutSection() {
  const linkedin = getSocial("LinkedIn")
  const github = getSocial("GitHub")
  const [availableNote, engagementNote] = about.highlights

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-background px-6 py-20 pt-24 text-foreground"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-blue-600/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal className="mb-16 text-center">
          <div className="mb-6 flex items-center justify-center">
            <Code2 className="mr-3 h-8 w-8 text-primary" aria-hidden="true" />
            <h2
              id="about-title"
              className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
            >
              About Me
            </h2>
          </div>
          <div className="mx-auto mb-4 h-1 w-24 rounded-full bg-primary" />
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{about.subtitle}</p>
        </Reveal>

        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {/* Introduction & expertise */}
          <Reveal className="space-y-8 lg:col-span-2">
            <div className={`${panel} p-8`}>
              <h3 className="mb-6 text-3xl font-bold">
                {about.heading} <span className="text-primary">{about.headingAccent}</span>
              </h3>
              <div className="space-y-4 leading-relaxed text-foreground/80">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>
                    <Emphasis text={paragraph} />
                  </p>
                ))}

                <div className="mt-6 rounded-lg border border-primary/30 bg-primary/10 p-4">
                  <div className="mb-2 flex items-center">
                    <Target className="mr-2 h-5 w-5 text-brand" aria-hidden="true" />
                    <span className="font-semibold text-brand">Working With Me</span>
                  </div>
                  <ul className="ml-7 list-disc space-y-1 text-sm text-foreground/80">
                    {about.workingWithMe.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 border-t border-border pt-6 text-foreground/80">
                <div className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4 text-brand" aria-hidden="true" />
                  <span>{site.location}</span>
                </div>
                <div className="flex items-center">
                  <span
                    className="mr-2 h-2 w-2 rounded-full bg-green-400 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span>{availableNote}</span>
                </div>
                <div className="flex items-center">
                  <Briefcase className="mr-2 h-4 w-4 text-brand" aria-hidden="true" />
                  <span>{engagementNote}</span>
                </div>
              </div>
            </div>

            <div className={`${panel} p-8`}>
              <h3 className="mb-6 flex items-center text-2xl font-bold">
                <Sparkles className="mr-3 h-6 w-6 text-primary" aria-hidden="true" />
                Expertise
              </h3>
              <ul className="grid gap-4 md:grid-cols-2">
                {specializations.map((spec) => (
                  <li
                    key={spec.name}
                    className="rounded-xl border border-border bg-muted/30 p-4 transition-all duration-300 hover:border-primary/50"
                  >
                    <div className="mb-2 flex items-center">
                      <span className={`mr-3 h-3 w-3 rounded-full ${spec.color}`} aria-hidden="true" />
                      <h4 className="font-semibold text-foreground">{spec.name}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{spec.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Stats, credentials & CTAs */}
          <Reveal className="space-y-8" delay={0.15}>
            <div className={`${panel} p-6`}>
              <h3 className="mb-6 text-center text-xl font-bold">Professional Stats</h3>
              <dl className="grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = icons[stat.icon]
                  return (
                    <div
                      key={stat.label}
                      className="flex flex-col-reverse rounded-xl border border-border bg-muted/30 p-4 text-center"
                    >
                      <dt className="text-xs text-muted-foreground">{stat.label}</dt>
                      <dd className="text-2xl font-bold text-foreground">{stat.value}</dd>
                      <Icon className={`mx-auto mb-2 h-6 w-6 ${stat.color}`} aria-hidden="true" />
                    </div>
                  )
                })}
              </dl>
            </div>

            <div className={`${panel} p-6`}>
              <h3 className="mb-4 flex items-center text-xl font-bold">
                <Award className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                Education & Certs
              </h3>
              <ul className="space-y-3">
                {about.credentials.map((credential) => (
                  <li key={credential.title} className="rounded-lg bg-muted/30 p-3">
                    <div className="text-sm font-medium text-foreground">{credential.title}</div>
                    <div className="text-xs text-muted-foreground">{credential.detail}</div>
                  </li>
                ))}
              </ul>
            </div>

            {linkedin && (
              <ExternalCta
                title="Let's Connect"
                label="View LinkedIn Profile"
                href={linkedin.href}
                note="Recommendations and work history"
              />
            )}
            {github && (
              <ExternalCta
                title="View Latest Projects"
                label="View my GitHub"
                href={github.href}
                note="Open-source code and experiments"
              />
            )}
          </Reveal>
        </div>

        <Reveal>
          <figure className={`${panel} mx-auto max-w-3xl p-8 text-center`}>
            <blockquote className="mb-4 text-xl font-light italic text-foreground/80 md:text-2xl">
              &ldquo;{about.quote.text}&rdquo;
            </blockquote>
            <figcaption className="font-medium text-brand">- {about.quote.author}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
