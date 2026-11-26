import { CalendarDays, Clock, Mail, MapPin } from "lucide-react"
import { contact } from "@/content/contact"
import { site, socials } from "@/content/site"
import { icons } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import ProjectBriefForm from "@/components/sections/project-brief-form"

/** Brand hover styles, keyed by social network name. */
const socialStyles: Record<string, string> = {
  GitHub: "hover:text-foreground hover:bg-muted",
  LinkedIn: "hover:text-blue-600 hover:bg-blue-500/10 dark:hover:text-blue-400",
  Twitter: "hover:text-sky-600 hover:bg-sky-500/10 dark:hover:text-sky-400",
  Facebook: "hover:text-blue-600 hover:bg-blue-500/10",
  Instagram: "hover:text-pink-600 hover:bg-pink-500/10 dark:hover:text-pink-400",
  Medium: "hover:text-green-600 hover:bg-green-500/10 dark:hover:text-green-400",
}

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-background px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 id="contact-title" className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            {contact.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{contact.subtitle}</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-border bg-card/50 p-6 shadow-xl sm:p-8">
            <h3 className="mb-6 text-2xl font-bold text-foreground">Project brief</h3>
            <ProjectBriefForm />
          </div>

          <aside className="space-y-6">
            {site.bookingUrl && (
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
                <h3 className="mb-2 text-lg font-bold text-foreground">Prefer to talk?</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Book a free 15-minute call to discuss your project.
                </p>
                <Button asChild className="w-full rounded-full">
                  <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="cta_book_call">
                    <CalendarDays aria-hidden="true" />
                    Book a call
                  </a>
                </Button>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-card/50 p-6">
              <h3 className="mb-4 text-lg font-bold text-foreground">Quick info</h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all underline-offset-4 hover:text-brand hover:underline"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {site.responseTime}
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {site.location}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card/50 p-6">
              <h3 className="mb-4 text-lg font-bold text-foreground">Find me online</h3>
              <ul className="grid grid-cols-3 gap-3">
                {socials.map((social) => {
                  const Icon = icons[social.icon]
                  return (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex flex-col items-center rounded-lg border border-border bg-muted/30 p-3 text-foreground/80 transition-colors ${socialStyles[social.name] ?? ""}`}
                      >
                        <Icon className="mb-1 h-5 w-5" aria-hidden="true" />
                        <span className="text-xs font-medium">{social.name}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
