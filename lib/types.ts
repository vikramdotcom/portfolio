/**
 * Shared content types.
 * Every file in /content is typed against these, so a typo or missing field
 * fails the build instead of breaking the page.
 */
import type { IconName } from "@/lib/icons"

export interface SocialLink {
  name: string
  href: string
  icon: IconName
  /** Shown in the hero section (the contact section shows all links). */
  featured?: boolean
}

export interface NavItem {
  name: string
  /** Section anchor on the home page, e.g. "#projects". */
  href: `#${string}`
  icon: IconName
}

export interface Project {
  slug: string
  title: string
  description: string
  image: string
  category: string
  tech: string[]
  links: { github?: string; live?: string }
  /** Display date, e.g. "January 2025". */
  date: string
}

export interface Experience {
  title: string
  company: string
  website?: string
  duration: string
  responsibilities: string[]
}

export interface Education {
  title: string
  institution: string
  duration: string
  type: "certification" | "degree"
  achievements: string[]
}

export interface Testimonial {
  name: string
  quote: string
  role?: string
  company?: string
  /** Link to where the review can be verified (Upwork, LinkedIn, …). */
  source?: string
}

export interface Skill {
  name: string
  icon: IconName
  /** Tailwind text color class for the icon. */
  color: string
  /** Shown in the "Core Technologies" strip. */
  core?: boolean
}

export interface Stat {
  label: string
  value: string
  icon: IconName
  color: string
  /** Also shown in the hero trust strip. */
  hero?: boolean
}

export interface Specialization {
  name: string
  description: string
  /** Tailwind background class for the dot. */
  color: string
}
