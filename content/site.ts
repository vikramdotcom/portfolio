import type { NavItem, SocialLink } from "@/lib/types"

/**
 * Site-wide details: identity, contact, availability and social links.
 * Edit here; every section, the metadata and the structured data read from this file.
 */
export const site = {
  name: "Vikram Singh",
  shortName: "Vikram",
  role: "Full-Stack Developer & AI Specialist",
  description:
    "Professional Full-Stack Developer and AI Specialist specializing in Next.js, React, TypeScript, and Agentic AI. Available for hire.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vikrambuilds.site",
  email: "vikram.dev.co@gmail.com",
  location: "Pakistan (Open to Remote)",
  resume: "/images/resume.pdf",
  image: "/images/vikram_.png",
  twitterHandle: "@vikramdotdev",
  availability: {
    available: true,
    label: "Available for hire",
  },
  hero: {
    /** Main headline: what you build and for whom. */
    headline: "I build fast, modern websites & AI agents that grow your business.",
    subheadline:
      "Full-stack developer specializing in Next.js, React and TypeScript. From landing pages and online stores to custom AI assistants, I design, build and launch it for you.",
    /** Rotating titles next to your name. */
    roles: ["Full-Stack Developer", "Frontend Specialist", "Agentic AI Developer", "Next.js Expert"],
    remoteNote: "Open to Remote Work",
  },
  responseTime: "Response within 24 hours",
  /** TODO(vikram): add a Cal.com / Calendly link to show a "Book a call" button. */
  bookingUrl: "",
  /** Turn whole sections on or off without touching code. */
  sections: {
    testimonials: true,
    pricing: true,
  },
} as const

export const socials: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/vikramdotcom", icon: "Github", featured: true },
  { name: "LinkedIn", href: "https://linkedin.com/in/vikramdotcom", icon: "Linkedin", featured: true },
  { name: "Twitter", href: "https://twitter.com/vikramdotdev", icon: "Twitter", featured: true },
  { name: "Facebook", href: "https://facebook.com/thaakur.saab", icon: "Facebook", featured: true },
  { name: "Instagram", href: "https://instagram.com/vikramintech", icon: "Instagram" },
  { name: "Medium", href: "https://medium.com/@vkram", icon: "Medium" },
]

const allNavItems: NavItem[] = [
  { name: "Services", href: "#services", icon: "Code" },
  { name: "Work", href: "#projects", icon: "Briefcase" },
  { name: "Pricing", href: "#pricing", icon: "Award" },
  { name: "About", href: "#about", icon: "User" },
  { name: "FAQ", href: "#faq", icon: "MessageSquare" },
  { name: "Contact", href: "#contact", icon: "Mail" },
]

/** Navbar links; links to sections that are switched off are hidden. */
export const navItems = allNavItems.filter((item) => item.href !== "#pricing" || site.sections.pricing)

export const getSocial = (name: string) => socials.find((s) => s.name === name)
