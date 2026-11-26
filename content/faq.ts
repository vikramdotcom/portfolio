import type { FaqItem } from "@/lib/types"

/*
 * TODO(vikram): replace with your actual terms (deposit %, revision rounds, support period).
 * These answers are also used by the AI assistant, so keep them accurate.
 */
export const faq: FaqItem[] = [
  {
    question: "How much does a project cost?",
    answer:
      "It depends on scope. After a short discovery call I send a fixed-price proposal so you know the full cost before any work starts.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Landing pages usually take 1–2 weeks, business websites and stores 3–5 weeks, and custom web apps 3–6 weeks. The proposal includes an exact timeline.",
  },
  {
    question: "How do payments work?",
    answer:
      "Payment terms are agreed in the proposal before work begins, typically a deposit to start and the balance on delivery. Larger projects can be split into milestones.",
  },
  {
    question: "How many revisions are included?",
    answer: "Each package includes revision rounds (listed in the pricing section and the proposal).",
  },
  {
    question: "Will I own the code and the website?",
    answer:
      "Yes. Once the project is paid in full, you own the code, design and content, and I hand over all accounts and access.",
  },
  {
    question: "How will we communicate during the project?",
    answer:
      "By email or your preferred chat app, with regular progress updates and a live preview link so you can see the work as it develops.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. Packages include a post-launch support period for fixes and questions, and ongoing maintenance is available afterwards.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer: "Yes. I work remotely with clients worldwide and adjust meeting times to your time zone.",
  },
]
