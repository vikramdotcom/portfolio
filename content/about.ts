import type { Specialization, Stat } from "@/lib/types"

/**
 * About section copy.
 * In `paragraphs` and `lookingFor`, wrap text in **double asterisks** to highlight it.
 */
export const about = {
  heading: "Full-Stack Developer",
  headingAccent: "Seeking New Opportunities",
  subtitle: "Passionate developer ready to bring your ideas to life",
  paragraphs: [
    "Hi, I'm **Vikram Singh**, a dedicated web developer with **2+ years of hands-on experience** building modern, scalable web applications. I'm currently **actively seeking new opportunities** to contribute to innovative projects and grow with a dynamic team.",
    "I specialize in creating **responsive, user-focused solutions** using React, Next.js, and TypeScript. With a background in Commerce, I bring a unique business perspective to technical challenges, ensuring solutions that are both technically sound and commercially viable.",
    "Having completed **30+ projects** ranging from e-commerce platforms to productivity tools, I'm passionate about **clean code, user experience**, and delivering results that exceed expectations. I'm eager to bring my skills to a team that values innovation and quality.",
  ],
  lookingFor: [
    "Full-time Frontend/Full-Stack Developer positions",
    "Remote or hybrid work opportunities",
    "Collaborative teams focused on modern web technologies",
    "Projects involving React, Next.js, and TypeScript",
  ],
  highlights: ["Available immediately", "Open to full-time & freelance"],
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
