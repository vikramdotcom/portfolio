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
} as const

export const socials: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/vikramdotcom", icon: "Github", featured: true },
  { name: "LinkedIn", href: "https://linkedin.com/in/vikramdotcom", icon: "Linkedin", featured: true },
  { name: "Twitter", href: "https://twitter.com/vikramdotdev", icon: "Twitter", featured: true },
  { name: "Facebook", href: "https://facebook.com/thaakur.saab", icon: "Facebook", featured: true },
  { name: "Instagram", href: "https://instagram.com/vikramintech", icon: "Instagram" },
  { name: "Medium", href: "https://medium.com/@vkram", icon: "Medium" },
]

export const navItems: NavItem[] = [
  { name: "Home", href: "#home", icon: "Home" },
  { name: "About", href: "#about", icon: "User" },
  { name: "Skills", href: "#skills", icon: "Code" },
  { name: "Projects", href: "#projects", icon: "Briefcase" },
  { name: "Experience", href: "#experience", icon: "Award" },
  { name: "Contact", href: "#contact", icon: "Mail" },
]

export const getSocial = (name: string) => socials.find((s) => s.name === name)
