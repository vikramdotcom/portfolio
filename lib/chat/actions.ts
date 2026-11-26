import { projects } from "@/content/projects"
import { site } from "@/content/site"

/** Home-page sections the assistant may link to. */
export const SECTION_IDS = ["services", "process", "projects", "pricing", "about", "faq", "contact"] as const

export type ChatAction =
  | { type: "navigate"; href: string; label: string }
  | { type: "link"; href: string; label: string }
  | { type: "contact"; label: string }

const ACTION_PATTERN = /\[\[(navigate|link|contact)(?::([^|\]]+))?\|([^\]]{1,40})\]\]/g

const allowedPaths = new Set<string>([
  ...SECTION_IDS.filter((id) => id !== "pricing" || site.sections.pricing).map((id) => `#${id}`),
  "/projects",
  ...projects.map((p) => `/projects/${p.slug}`),
])

const allowedLinks = new Set<string>([site.bookingUrl].filter(Boolean))

/**
 * Splits an assistant reply into display text and action buttons.
 * Targets are checked against an allowlist so the model can never produce an arbitrary link.
 */
export function parseActions(raw: string): { text: string; actions: ChatAction[] } {
  const actions: ChatAction[] = []
  for (const match of raw.matchAll(ACTION_PATTERN)) {
    const [, type, target = "", label] = match
    const cleanLabel = label.trim()
    if (type === "contact") actions.push({ type: "contact", label: cleanLabel })
    else if (type === "navigate" && allowedPaths.has(target.trim()))
      actions.push({ type: "navigate", href: target.trim(), label: cleanLabel })
    else if (type === "link" && allowedLinks.has(target.trim()))
      actions.push({ type: "link", href: target.trim(), label: cleanLabel })
  }

  const text = raw
    .replace(ACTION_PATTERN, "")
    // Hide a half-streamed action tag at the end of the text.
    .replace(/\[\[[^\]]*$/, "")
    .trim()

  return { text, actions: actions.slice(0, 2) }
}
