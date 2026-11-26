"use client"

import { useEffect } from "react"
import { track, type AnalyticsEvent } from "@/lib/analytics"

/**
 * Tracks clicks on any element with `data-track="event_name"` (and optional `data-track-label`).
 * Lets Server Components record CTA clicks without becoming client components.
 */
export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]")
      if (!el?.dataset.track) return
      const label = el.dataset.trackLabel
      track(el.dataset.track as AnalyticsEvent, label ? { label } : undefined)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
