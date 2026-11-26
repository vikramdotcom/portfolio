import { faq } from "@/content/faq"
import { packages, processSteps, services } from "@/content/services"
import { site } from "@/content/site"

/** Suggested first questions shown when the chat opens. */
export const QUICK_REPLIES = [
  "What services do you offer?",
  "How much does a website cost?",
  "Show me your AI projects",
  "How do we get started?",
] as const

/**
 * Offline answers used when the AI service is unavailable (no API key, outage or rate limit).
 * Written in the same action-tag format as AI replies so the UI renders buttons the same way.
 */
export function fallbackAnswer(question: string): string {
  const q = question.toLowerCase()
  // Match at the start of a word, so "ai" doesn't match "email" but "service" matches "services".
  const has = (...words: string[]) => words.some((w) => new RegExp(`(^|\\W)${w}`).test(q))

  if (has("service", "offer", "build", "do you do", "help with")) {
    return `${site.shortName} offers:\n${services.map((s) => `- **${s.title}**: ${s.description}`).join("\n")}\n[[navigate:#services|See services]]`
  }
  if (has("cost", "price", "pricing", "budget", "how much", "quote", "package")) {
    const pricing = site.sections.pricing ? "\n[[navigate:#pricing|See packages]]" : ""
    return `Every project gets a fixed-price proposal after a short discovery call. There are ${packages.length} packages (${packages.map((p) => p.name).join(", ")}) to show what's typically included.${pricing}\n[[contact|Get a quote]]`
  }
  if (has("ai", "agent", "chatbot", "bot")) {
    return `${site.shortName} builds AI agents and chatbots that answer customers, qualify leads and automate repetitive work. You can see an example in the projects.\n[[navigate:/projects|View projects]]\n[[contact|Discuss an AI project]]`
  }
  if (has("project", "work", "portfolio", "example")) {
    return `Here's a selection of recent work, from e-commerce stores to AI agents.\n[[navigate:#projects|See selected work]]\n[[navigate:/projects|All projects]]`
  }
  if (has("start", "process", "begin", "next step", "hire", "contact", "work together")) {
    return `It's simple: ${processSteps.map((s, i) => `${i + 1}. ${s.title}`).join(", ")}. The first step is sending a short project brief.\n[[contact|Send a project brief]]`
  }
  const match = faq.find((f) =>
    f.question
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4)
      .some((w) => q.includes(w)),
  )
  if (match) return `${match.answer}\n[[navigate:#faq|More FAQs]]`

  return `The AI assistant isn't available right now, but ${site.shortName} replies personally: email ${site.email} or send a project brief.\n[[contact|Send a project brief]]`
}
