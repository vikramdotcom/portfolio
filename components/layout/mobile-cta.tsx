"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Sticky "Start a Project" bar for phones. Appears once the hero is scrolled past
 * and hides again while the contact form or footer is on screen.
 */
export function MobileCta() {
  const [pastHero, setPastHero] = useState(false)
  const [nearContact, setNearContact] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("home")
    const targets = ["contact", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!hero) return

    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting))
    heroObserver.observe(hero)

    const visible = new Set<Element>()
    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setNearContact(visible.size > 0)
    })
    targets.forEach((el) => contactObserver.observe(el))

    return () => {
      heroObserver.disconnect()
      contactObserver.disconnect()
    }
  }, [])

  const show = pastHero && !nearContact

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
    >
      <Button asChild className="h-11 w-full rounded-full text-base" tabIndex={show ? 0 : -1}>
        <a href="#contact" tabIndex={show ? 0 : -1} data-track="cta_start_project" data-track-label="mobile-bar">
          Start a Project
          <ArrowRight aria-hidden="true" />
        </a>
      </Button>
    </div>
  )
}
