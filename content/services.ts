import type { Package, ProcessStep, Service } from "@/lib/types"

/*
 * TODO(vikram): confirm services, timelines and prices.
 * Leave `startingPrice` / `price` out to show "Custom quote".
 */

/** What clients can hire you for. Shown in the Services section and used by the contact form. */
export const services: Service[] = [
  {
    id: "web-apps",
    title: "Custom Web Apps",
    description: "Fast, scalable web applications built with Next.js, React and TypeScript.",
    icon: "Code2",
    deliverables: [
      "Responsive UI",
      "Authentication & dashboards",
      "Database & API integration",
      "Deployment on Vercel",
    ],
    timeline: "3–6 weeks",
  },
  {
    id: "ecommerce",
    title: "E-commerce Stores",
    description: "Online stores that load fast and convert, from product catalogue to checkout.",
    icon: "ShoppingCart",
    deliverables: ["Product & cart management", "Secure payments", "CMS for products", "SEO-ready pages"],
    timeline: "3–5 weeks",
  },
  {
    id: "landing-pages",
    title: "Landing Pages & Websites",
    description: "Conversion-focused business websites and landing pages that look great on every device.",
    icon: "LayoutTemplate",
    deliverables: ["Modern responsive design", "Contact / lead forms", "Basic SEO", "Analytics setup"],
    timeline: "1–2 weeks",
  },
  {
    id: "ai-agents",
    title: "AI Agents & Chatbots",
    description: "AI assistants that answer customers, qualify leads or automate repetitive work.",
    icon: "Bot",
    deliverables: [
      "Custom chatbot for your site",
      "Integration with your data",
      "Workflow automation",
      "Usage & cost controls",
    ],
    timeline: "2–4 weeks",
  },
  {
    id: "maintenance",
    title: "Maintenance & Improvements",
    description: "Ongoing updates, performance fixes and new features for an existing site or app.",
    icon: "Wrench",
    deliverables: ["Bug fixes", "Performance & SEO audits", "New features", "Monthly updates"],
    timeline: "Ongoing",
  },
]

/** Pricing tiers. The highlighted tier is visually emphasized. */
export const packages: Package[] = [
  {
    name: "Starter",
    bestFor: "A landing page or small business website",
    features: ["Up to 5 pages", "Responsive design", "Contact form", "Basic SEO setup", "1 round of revisions"],
  },
  {
    name: "Professional",
    bestFor: "A complete business site, store or web app",
    highlighted: true,
    features: [
      "Custom design & development",
      "CMS or admin dashboard",
      "Integrations (payments, email, APIs)",
      "Performance & SEO optimization",
      "2 rounds of revisions",
      "30 days of post-launch support",
    ],
  },
  {
    name: "Premium",
    bestFor: "Full-stack products and AI-powered features",
    features: [
      "Everything in Professional",
      "Custom backend & database",
      "AI agent or chatbot integration",
      "Priority communication",
      "60 days of post-launch support",
    ],
  },
]

/** How a project runs, start to finish. */
export const processSteps: ProcessStep[] = [
  {
    title: "Discovery",
    description: "A short call to understand your goals, audience and must-have features.",
    icon: "Phone",
  },
  {
    title: "Proposal",
    description: "A clear scope, timeline and price, so you know exactly what you're getting.",
    icon: "ClipboardList",
  },
  {
    title: "Design & Build",
    description: "I design and develop in small steps and share progress with you regularly.",
    icon: "PenTool",
  },
  {
    title: "Launch",
    description: "Testing on real devices, deployment, and handover of everything you need.",
    icon: "Rocket",
  },
  {
    title: "Support",
    description: "Help after launch with fixes, questions and future improvements.",
    icon: "LifeBuoy",
  },
]
