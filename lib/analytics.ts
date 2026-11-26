import { track as vercelTrack } from "@vercel/analytics"

/** Custom events shown in Vercel Analytics → Events. Add new names here so they stay consistent. */
export type AnalyticsEvent =
  | "cta_start_project"
  | "cta_book_call"
  | "cta_package"
  | "cta_custom_project"
  | "project_opened"
  | "brief_submitted"
  | "chat_opened"
  | "chat_lead_handoff"

export function track(event: AnalyticsEvent, properties?: Record<string, string | number | boolean>) {
  try {
    vercelTrack(event, properties)
  } catch {
    // Analytics must never break the page.
  }
}
