"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"
import { fadeUp } from "@/lib/motion"

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait before animating. */
  delay?: number
}

/**
 * Fades children up the first time they scroll into view.
 * Lets sections stay Server Components while still animating.
 * Renders statically when the user prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}
