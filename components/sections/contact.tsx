"use client"

import { useForm, ValidationError } from "@formspree/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Mail, MessageSquare, Send, User } from "lucide-react"
import { site, socials } from "@/content/site"
import { icons } from "@/lib/icons"

/** Brand hover styles, keyed by social network name. */
const socialStyles: Record<string, string> = {
  GitHub: "hover:text-foreground hover:bg-muted",
  LinkedIn: "hover:text-blue-600 hover:bg-blue-500/10 dark:hover:text-blue-400",
  Twitter: "hover:text-sky-600 hover:bg-sky-500/10 dark:hover:text-sky-400",
  Facebook: "hover:text-blue-600 hover:bg-blue-500/10",
  Instagram: "hover:text-pink-600 hover:bg-pink-500/10 dark:hover:text-pink-400",
  Medium: "hover:text-green-600 hover:bg-green-500/10 dark:hover:text-green-400",
}

// Formspree form IDs are public (they ship to the browser), so a fallback is safe.
const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "xpwzljbl"

const ContactPage = () => {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID)

  if (state.succeeded) {
    return (
      <section
        id="contact"
        aria-label="Contact"
        className="flex min-h-screen items-center justify-center bg-background p-6"
      >
        <Card className="mx-auto w-full max-w-md border border-border bg-card/50 p-8 shadow-2xl">
          <CardContent className="space-y-6 text-center">
            <CheckCircle className="mx-auto h-16 w-16 text-green-600 dark:text-green-400" />
            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-foreground" role="status">
                Message Sent Successfully!
              </h2>
              <p className="text-lg text-foreground/80">Thank you for reaching out. I'll get back to you soon! 😎</p>
            </div>
            <Button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-primary px-8 py-3 text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              <Send className="mr-2 h-4 w-4" />
              Send Another Message
            </Button>
          </CardContent>
        </Card>
      </section>
    )
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 id="contact-title" className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Let's start a conversation and build something amazing together
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="border border-border bg-card/50 shadow-xl transition-all duration-300 hover:border-primary/50">
            <CardHeader className="pb-6 text-center">
              <CardTitle className="text-2xl font-bold text-foreground">Send a Message</CardTitle>
              <p className="text-muted-foreground">Fill out the form below and I'll get back to you</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label htmlFor="name" className="flex items-center text-sm font-medium text-foreground/80">
                    <User className="mr-2 h-4 w-4 text-brand" />
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    className="rounded-lg border-border bg-muted/50 text-foreground focus:border-primary focus:ring-primary/20"
                    required
                    placeholder="Your name"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="flex items-center text-sm font-medium text-foreground/80">
                    <Mail className="mr-2 h-4 w-4 text-brand" />
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    className="rounded-lg border-border bg-muted/50 text-foreground focus:border-primary focus:ring-primary/20"
                    required
                    placeholder="your.email@example.com"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="text-sm text-red-400"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="flex items-center text-sm font-medium text-foreground/80">
                    <MessageSquare className="mr-2 h-4 w-4 text-brand" />
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    className="min-h-[120px] resize-none rounded-lg border-border bg-muted/50 text-foreground focus:border-primary focus:ring-primary/20"
                    required
                    placeholder="Your message here..."
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-sm text-red-400"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full rounded-lg bg-primary py-3 text-lg font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90"
                >
                  {state.submitting ? (
                    <>
                      <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Social Links & Info */}
          <div className="space-y-2">
            {/* Contact Info */}
            <Card className="border border-border bg-card/50 shadow-xl transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-foreground">Let's Connect</CardTitle>
                <p className="text-muted-foreground">Find me on these platforms</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {socials.map((social) => {
                    const Icon = icons[social.icon]
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex flex-col items-center rounded-lg border border-border bg-muted/30 p-4 transition-all duration-300 ${socialStyles[social.name] ?? ""} hover:scale-105 hover:border-foreground/30`}
                      >
                        <Icon className="mb-2 h-6 w-6" aria-hidden="true" />
                        <span className="text-sm font-medium">{social.name}</span>
                      </a>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Card className="border border-border bg-card/50 shadow-xl transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6">
                <h3 className="mb-4 text-xl font-bold text-foreground">Quick Info</h3>
                <div className="space-y-3 text-foreground/80">
                  <div className="flex items-center">
                    <Mail className="mr-3 h-4 w-4 text-brand" />
                    <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-brand/80 hover:underline">
                      {site.email}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="mr-3 h-4 w-4 text-brand" />
                    <span>Available for freelance work</span>
                  </div>
                  <div className="flex items-center">
                    <User className="mr-3 h-4 w-4 text-brand" />
                    <span>{site.responseTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
