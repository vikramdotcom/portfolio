import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  /** Used for aria-labelledby on the parent section. */
  id: string
  title: ReactNode
  description?: string
  icon?: LucideIcon
  className?: string
}

/** Consistent section title: optional icon, heading, accent bar and description. */
export function SectionHeading({ id, title, description, icon: Icon, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <div className="mb-4 flex items-center justify-center">
        {Icon && <Icon className="mr-3 h-8 w-8 text-purple-600" aria-hidden="true" />}
        <h2 id={id} className="text-3xl font-bold text-white md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mx-auto h-1 w-24 rounded-full bg-purple-600" />
      {description && <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">{description}</p>}
    </div>
  )
}
