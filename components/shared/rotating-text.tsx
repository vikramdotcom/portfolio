"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

interface RotatingTextProps {
  items: readonly string[]
  /** Milliseconds each item stays on screen. */
  interval?: number
  className?: string
}

/**
 * Cycles through short phrases. Purely decorative: screen readers get the full list once,
 * and visitors who prefer reduced motion see only the first phrase.
 */
export function RotatingText({ items, interval = 3000, className }: RotatingTextProps) {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || items.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [reduceMotion, items.length, interval])

  return (
    <span className={className}>
      <span className="sr-only">{items.join(", ")}</span>
      <span
        key={index}
        aria-hidden="true"
        className="inline-block motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
      >
        {items[index]}
      </span>
    </span>
  )
}
