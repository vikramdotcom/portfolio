"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

/**
 * Returns the id of the page section currently in the middle of the viewport.
 * Watches every `main section[id]`, so a section that isn't in the navbar
 * (e.g. Testimonials) correctly clears the navbar highlight.
 */
export function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  // The navbar lives in the layout and isn't remounted on navigation, so re-scan per page.
  const pathname = usePathname()

  useEffect(() => {
    setActive(null)
    const sections = document.querySelectorAll<HTMLElement>("main section[id]")
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      // A thin band across the middle of the screen decides which section is "current".
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return active
}
