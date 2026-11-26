import type { Skill } from "@/lib/types"

/** Technologies grid. `core: true` also shows the skill in the "Core Technologies" strip. */
export const skills: Skill[] = [
  { name: "React", icon: "Code2", color: "text-blue-600 dark:text-blue-400", core: true },
  { name: "Next.js", icon: "Globe", color: "text-foreground", core: true },
  { name: "TypeScript", icon: "FileCode", color: "text-blue-600 dark:text-blue-400", core: true },
  { name: "JavaScript", icon: "Zap", color: "text-yellow-600 dark:text-yellow-400", core: true },
  { name: "Node.js", icon: "Server", color: "text-green-600 dark:text-green-400", core: true },
  { name: "Python", icon: "Terminal", color: "text-blue-600 dark:text-blue-300", core: true },
  { name: "PostgreSQL", icon: "Database", color: "text-blue-600 dark:text-blue-300", core: true },
  { name: "MongoDB", icon: "HardDrive", color: "text-green-600 dark:text-green-400", core: true },
  { name: "AWS", icon: "Cloud", color: "text-orange-600 dark:text-orange-400", core: true },
  { name: "Docker", icon: "Box", color: "text-blue-600 dark:text-blue-400", core: true },
  { name: "Git", icon: "GitBranch", color: "text-red-600 dark:text-red-400", core: true },
  { name: "Tailwind CSS", icon: "Palette", color: "text-cyan-600 dark:text-cyan-400", core: true },
  { name: "GraphQL", icon: "Layers", color: "text-pink-600 dark:text-pink-400" },
  { name: "Express.js", icon: "Workflow", color: "text-foreground/70" },
  { name: "Supabase", icon: "Database", color: "text-green-600 dark:text-green-300" },
  { name: "Vercel", icon: "Monitor", color: "text-foreground" },
  { name: "Prisma", icon: "Settings", color: "text-indigo-600 dark:text-indigo-400" },
  { name: "Firebase", icon: "Zap", color: "text-yellow-600 dark:text-yellow-500" },
  { name: "React Native", icon: "Smartphone", color: "text-blue-600 dark:text-blue-300" },
  { name: "Linux", icon: "Terminal", color: "text-foreground/80" },
]
