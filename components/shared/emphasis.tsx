import { Fragment } from "react"

/**
 * Renders plain text where **double-asterisk** segments are highlighted.
 * Lets content files keep simple strings while still emphasizing key phrases.
 */
export function Emphasis({ text, className = "font-medium text-purple-400" }: { text: string; className?: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={className}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
