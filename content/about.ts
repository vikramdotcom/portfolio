import type { Specialization, Stat } from "@/lib/types"

/**
 * About section copy.
 * In `paragraphs`, wrap text in **double asterisks** to highlight it.
 */
export const about = {
  heading: "Full-Stack Developer",
  headingAccent: "for Your Next Project",
  subtitle: "A developer who thinks about your business, not just the code",
  paragraphs: [
    "Hi, I'm **Vikram Singh**, a freelance web developer with **2+ years of hands-on experience** building modern, scalable web applications and AI-powered tools for clients around the world.",
    "I specialize in **responsive, user-focused solutions** using React, Next.js, and TypeScript. With a background in Commerce, I bring a business perspective to every project, so what I build is both technically sound and commercially useful.",
    "Having completed **30+ projects** ranging from e-commerce platforms to AI agents, I care about **clean code, great user experience** and clear communication from the first call to launch day.",
  ],
  /** Shown in the "Working with me" box. */
  workingWithMe: [
    "Clear fixed-price proposals before work starts",
    "Regular progress updates and a live preview link",
    "Clean, documented code that you fully own",
    "Support after launch",
  ],
  highlights: ["Available for new projects", "Freelance & long-term collaborations"],
  credentials: [
    { title: "Bachelor of Commerce", detail: "University of Sindh" },
    { title: "Web Development", detail: "Self-taught & Certified" },
    { title: "AI & Modern Tech", detail: "Continuous Learning" },
  ],
  quote: {
    text: "Great things are not done by impulse, but by a series of small things brought together.",
    author: "Vincent Van Gogh",
  },
}

export const stats: Stat[] = [
  { icon: "Code2", label: "Projects Completed", value: "30+", color: "text-blue-600 dark:text-blue-400", hero: true },
  { icon: "Star", label: "Followers on Socials", value: "30k+", color: "text-amber-600 dark:text-amber-400" },
  { icon: "Users", label: "Happy Clients", value: "25+", color: "text-green-600 dark:text-green-400", hero: true },
  { icon: "Award", label: "Years Experience", value: "2+", color: "text-brand", hero: true },
]

export const specializations: Specialization[] = [
  {
    name: "Full Stack Development",
    description: "React, Next.js, TypeScript, Python, Postgres",
    color: "bg-purple-400",
  },
  { name: "AI Agents Development", description: "Building AI agents", color: "bg-blue-400" },
  { name: "E-commerce Solutions", description: "Online stores & marketplaces", color: "bg-green-400" },
  { name: "Responsive Design", description: "Mobile-first approach", color: "bg-amber-400" },
]
