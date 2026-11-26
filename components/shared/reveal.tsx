"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before animating. */
  delay?: number
}

/**
 * Fades children up the first time they scroll into view.
 * Uses IntersectionObserver + CSS (see `[data-reveal]` in globals.css) instead of an animation library,
 * so sections stay Server Components and the page ships less JavaScript.
 * The CSS only hides content for visitors who allow motion, and <noscript> styles keep it visible without JS.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={shown ? "shown" : "pending"}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={className}
    >
      {children}
    </div>
  )
}
