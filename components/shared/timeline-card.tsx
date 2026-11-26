import { Calendar } from "lucide-react"
import type { ReactNode } from "react"

interface TimelineCardProps {
  header: ReactNode
  duration: string
  points: string[]
  pointsTitle?: string
  /** Draw the connector line down to the next card. */
  connector?: boolean
}

/** Card used by the Experience and Education timelines. */
export function TimelineCard({ header, duration, points, pointsTitle, connector }: TimelineCardProps) {
  return (
    <li className="relative rounded-xl border border-border bg-card/50 p-6 shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-xl md:p-8">
      {connector && (
        <div
          className="absolute left-4 top-full h-8 w-0.5 bg-gradient-to-b from-primary to-transparent md:left-8"
          aria-hidden="true"
        />
      )}
      <div
        className="absolute -left-2 top-6 h-4 w-4 rounded-full border-4 border-border bg-primary md:-left-1"
        aria-hidden="true"
      />

      <div className="ml-6 md:ml-8">
        <div className="mb-4 flex flex-col md:flex-row md:items-start md:justify-between">
          <div className="flex-1">{header}</div>
          <div className="mt-2 flex items-center text-sm text-foreground/80 md:mt-0 md:text-base">
            <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
            <span className="whitespace-nowrap">{duration}</span>
          </div>
        </div>

        {pointsTitle && <h4 className="mb-3 text-lg font-medium text-foreground">{pointsTitle}</h4>}
        <ul className="space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-start">
              <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <p className="leading-relaxed text-foreground/80">{point}</p>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
