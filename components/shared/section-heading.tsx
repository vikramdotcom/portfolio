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
  /** Use "h1" when this is the page's main heading (e.g. /projects). */
  as?: "h1" | "h2"
}

/** Consistent section title: optional icon, heading, accent bar and description. */
export function SectionHeading({
  id,
  title,
  description,
  icon: Icon,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <div className="mb-4 flex items-center justify-center">
        {Icon && <Icon className="mr-3 h-8 w-8 text-primary" aria-hidden="true" />}
        <Heading id={id} className="text-3xl font-bold text-foreground md:text-4xl">
          {title}
        </Heading>
      </div>
      <div className="mx-auto h-1 w-24 rounded-full bg-primary" />
      {description && <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>}
    </div>
  )
}
