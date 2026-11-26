# Vikram Singh — Freelance Portfolio

> Full-Stack Developer & Agentic AI Specialist · [vikrambuilds.site](https://vikrambuilds.site)

This README is both the **project documentation** and the **upgrade plan** for turning the current personal portfolio into a **freelance-ready site**: one that explains what I offer, proves I can deliver it, makes it easy for a client to start a project, and guides visitors with an AI assistant.

All work happens in this repository, on the existing Next.js 15 + Tailwind + shadcn/ui codebase. Nothing gets rewritten from scratch. Each phase below leaves the site deployable.

If you like this portfolio, please give it a ⭐

---

## Table of Contents

1. [Goals](#1-goals)
2. [Tech Stack](#2-tech-stack)
3. [Current State Audit](#3-current-state-audit)
4. [Target Architecture](#4-target-architecture)
5. [Content Layer (Single Source of Truth)](#5-content-layer-single-source-of-truth)
6. [Freelance Features](#6-freelance-features)
7. [UI / UX Design System](#7-ui--ux-design-system)
8. [AI Chatbot — "Portfolio Guide"](#8-ai-chatbot--portfolio-guide)
9. [Accessibility](#9-accessibility)
10. [Performance & SEO](#10-performance--seo)
11. [Code Standards](#11-code-standards)
12. [Getting Started](#12-getting-started)
13. [Environment Variables](#13-environment-variables)
14. [How to Update Content](#14-how-to-update-content)
15. [Implementation Roadmap](#15-implementation-roadmap)
16. [Testing & QA Checklist](#16-testing--qa-checklist)
17. [Deployment](#17-deployment)
18. [License](#18-license)

---

## 1. Goals

| Goal | What it means for a visitor | How we measure it |
|---|---|---|
| **Clear offer** | Within 5 seconds a client knows what I build and for whom | Hero headline + Services section above the fold on desktop |
| **Proof** | Case studies with problem → solution → result, real testimonials | Each project has an outcome metric or client quote |
| **Low-friction contact** | One click to "Start a project" from anywhere | Sticky CTA, project-brief form, booking link, WhatsApp/email |
| **Guided experience** | An AI assistant answers "what do you do / how much / how long" and routes to contact | Chat → lead conversion tracked in analytics |
| **Maintainable code** | Updating a project, price or testimonial means editing one data file | No content hard-coded inside JSX components |
| **Fast & accessible** | Lighthouse ≥ 95 on all four categories, WCAG 2.2 AA | Lighthouse CI + axe checks before each release |

---

## 2. Tech Stack

| Layer | Current | Planned additions |
|---|---|---|
| Framework | Next.js 15 (App Router), React 18, TypeScript | Server Components by default, Route Handlers for APIs |
| Styling | Tailwind CSS 3, `tailwindcss-animate`, shadcn/ui | Design tokens via CSS variables, light/dark theme |
| Animation | Framer Motion 12 | Replaced by CSS animations + a small `<Reveal>` (IntersectionObserver); `prefers-reduced-motion` respected |
| Icons | lucide-react, react-icons, @radix-ui/react-icons | Consolidate on **lucide-react** only |
| Forms | Formspree (`@formspree/react`) | Formspree via `fetch` + `react-hook-form` validation, project-brief form |
| AI | — | `@anthropic-ai/sdk` (Claude) behind a streaming Route Handler |
| Analytics | `@vercel/analytics` | Custom events (CTA clicks, chat opened, lead submitted) |
| Hosting | Vercel | Same; rate limiting via Upstash Redis (optional) |

---

## 3. Current State Audit

Findings from reviewing the existing code. These are fixed in **Phase 1** before new features are added.

### Structure
- `app/page.tsx` is marked `'use client'`, which forces the **whole home page** to render on the client. Only interactive pieces (navbar menu, animations, form, chat) need to be client components.
- All content (projects, skills, experience, reviews, social links) is **hard-coded inside components**. Social links are duplicated in `hero.tsx` and `contactMe.tsx`.
- Both a single-page layout (`#projects` anchors) and separate routes (`/projects`, `/about`, …) exist and render the same components, creating duplicate content for SEO and two navigation models.
- Three icon libraries are installed; only one is needed.

### UX bugs
- `components/hero.tsx` — **"Explore Services"** button has no action and there is no Services section.
- `components/hero.tsx` — **"View My Work"** nests a `<Link>` inside a `<Button>` (`<a>` inside `<button>`, invalid HTML, and only the text is clickable). Use `<Button asChild>`.
- `components/hero.tsx` — background uses `/placeholder.svg`, which doesn't exist in `public/` (404 on every load).
- `components/hero.tsx` — Facebook URL `facebook.com/in/vikramdotcom` uses a LinkedIn-style path and is likely broken.
- `components/projects.tsx` — some descriptions don't match the tech list (e.g. "Anime search… built with Next.js" lists Streamlit/Python; "Real estate… Next.js" lists HTML/CSS/JS). Image URLs carry meaningless `?height=…` query strings. "Openai Advance Agent" has `liveLink: "#"`, which renders a dead button.
- Infinite animations (floating orbs, spinning badge) run regardless of `prefers-reduced-motion`.

### Config
- `app/layout.tsx` — `verification.google` is the literal placeholder `"your-google-verification-code"`.
- `next.config.ts` — `eslint.ignoreDuringBuilds: true` hides lint errors, and `images.remotePatterns` allows **any** HTTPS host (`hostname: '**'`).
- `@next/font` (deprecated) is installed alongside the built-in `next/font`.

---

## 4. Target Architecture

```
my-portfolio/
├── app/
│   ├── layout.tsx                 # Root layout: fonts, theme, Navbar, Footer, ChatWidget
│   ├── page.tsx                   # Home (Server Component) – composes sections
│   ├── projects/
│   │   ├── page.tsx               # All projects with filters
│   │   └── [slug]/page.tsx        # Case study page (generated from content)
│   ├── services/page.tsx          # Detailed services + packages
│   ├── api/
│   │   ├── chat/route.ts          # Streaming AI assistant endpoint
│   │   └── lead/route.ts          # Project-brief submissions (optional, if not Formspree)
│   ├── sitemap.ts · robots.ts · manifest.ts · not-found.tsx · loading.tsx
│   └── globals.css                # Design tokens (CSS variables)
│
├── components/
│   ├── layout/                    # Navbar, Footer (later: StickyCTA, ThemeToggle)
│   ├── seo/                       # JSON-LD structured data built from /content
│   ├── sections/                  # Hero, Services, Process, Projects, Testimonials,
│   │                              # Pricing, About, Experience, FAQ, Contact
│   ├── chat/                      # ChatLauncher, ChatWindow (lazy), ChatMessage
│   ├── shared/                    # SectionHeading, Reveal, TimelineCard, Emphasis
│   └── ui/                        # shadcn/ui primitives (button, card, input, textarea, …)
│
├── content/                       # ← ALL editable content lives here
│   ├── site.ts                    # Name, tagline, availability, contact, socials, booking URL
│   ├── services.ts                # Service offerings
│   ├── packages.ts                # Pricing tiers
│   ├── about.ts                   # About copy, stats, specializations
│   ├── projects.ts                # Projects + case-study fields
│   ├── testimonials.ts
│   ├── experience.ts              # Work history + education
│   ├── skills.ts
│   ├── process.ts                 # How I work (steps)
│   └── faq.ts
│
├── lib/
│   ├── utils.ts                   # cn() and small helpers
│   ├── types.ts                   # Shared content types (Project, Service, …)
│   ├── icons.ts                   # Icon registry: content refers to icons by name
│   ├── chat/
│   │   ├── system-prompt.ts       # Builds the assistant prompt from /content
│   │   ├── actions.ts             # Parses [[action]] tags against an allowlist
│   │   ├── quick-replies.ts       # Suggested questions + offline answers
│   │   ├── protocol.ts            # Types/constants shared by server and browser
│   │   └── rate-limit.ts          # Per-IP throttling
│   └── analytics.ts               # track('cta_click', …) wrapper
│
├── hooks/
│   ├── use-chat.ts                # Chat state + streaming reader
│   └── use-active-section.ts      # Highlights current nav item on scroll
│
└── public/images/                 # Optimized images (webp/avif), resume.pdf, og-image.png
```

### Rules
- **Server Components by default.** Add `'use client'` only to the smallest component that needs state, effects or event handlers (e.g. wrap an animation in a tiny `<Reveal>` client component instead of making a whole section client-side).
- **Sections receive data as props** from `content/*`. A section never imports another section.
- **One navigation model:** the home page is a single scrolling page with anchors; `/projects/[slug]` and `/services` are real pages for depth and SEO. Remove the duplicate `/about`, `/skills`, `/experience`, `/contactMe` routes (redirect them to anchors in `next.config.ts` so existing links keep working).

---

## 5. Content Layer (Single Source of Truth)

Every piece of text, link and number shown on the site comes from typed files in `content/`. The AI chatbot reads the **same files**, so the site and the assistant never disagree.

```ts
// lib/types.ts
export interface Project {
  slug: string
  title: string
  summary: string              // one line for cards
  category: "Web App" | "E-commerce" | "AI Agent" | "Landing Page"
  tech: string[]
  image: { src: string; alt: string }
  links: { live?: string; github?: string }
  featured: boolean
  date: string                 // ISO, e.g. "2025-01"
  caseStudy?: {
    client?: string
    problem: string
    solution: string
    results: string[]          // e.g. "Page load cut from 4.1s to 1.2s"
    role: string
    duration: string
  }
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string                 // lucide icon name
  deliverables: string[]
  startingPrice?: string       // "From $499"
  timeline?: string            // "1–2 weeks"
}

export interface Package {
  name: "Starter" | "Professional" | "Premium"
  price: string
  bestFor: string
  features: string[]
  highlighted?: boolean
  cta: { label: string; href: string }
}
```

```ts
// content/site.ts
export const site = {
  name: "Vikram Singh",
  role: "Full-Stack Developer & Agentic AI Specialist",
  tagline: "I build fast, conversion-focused web apps and AI agents for startups and small businesses.",
  availability: { status: "available", note: "Taking new projects from December" },
  location: "Remote · Worldwide",
  email: "hello@vikrambuilds.site",
  bookingUrl: "https://cal.com/<your-handle>/intro-call",
  resume: "/images/resume.pdf",
  socials: [
    { name: "GitHub",   href: "https://github.com/vikramdotcom",       icon: "Github" },
    { name: "LinkedIn", href: "https://linkedin.com/in/vikramdotcom",  icon: "Linkedin" },
    { name: "X",        href: "https://twitter.com/vikramdotdev",      icon: "Twitter" },
  ],
} as const
```

---

## 6. Freelance Features

New and reworked sections, in page order. Each one is a component in `components/sections/` fed by a file in `content/`.

| # | Section | Purpose | Key UX details |
|---|---|---|---|
| 1 | **Hero** (rework) | State the offer and who it's for | Outcome-focused headline, availability badge from `site.availability`, primary CTA **"Start a project"**, secondary **"See my work"**, trust strip (e.g. "15+ projects · 5★ client reviews") |
| 2 | **Services** (new) | What I can be hired for | 4–6 cards: Next.js web apps, E-commerce, Landing pages, AI agents & chatbots, API/backend, Maintenance. Each shows deliverables, timeline, "from" price |
| 3 | **Process** (new) | Reduce uncertainty | 4–5 steps: Discovery call → Proposal → Design & build (weekly demos) → Launch → Support |
| 4 | **Projects / Case Studies** (rework) | Proof | Filter chips by category, featured first, card → `/projects/[slug]` with problem / solution / results / tech / screenshots |
| 5 | **Testimonials** (rework) | Social proof | Name, role, company, avatar, rating, link to source (Upwork/Fiverr/LinkedIn) where possible |
| 6 | **Pricing / Packages** (new) | Qualify leads | 3 tiers + "Custom quote" card; highlighted middle tier; clear what's included |
| 7 | **About + Experience** (merge) | Personal trust | Short story, photo, skills grouped by area (Frontend / Backend / AI / Tools), timeline |
| 8 | **FAQ** (new) | Answer objections | Accordion: payment terms, revisions, timelines, communication, ownership of code, post-launch support |
| 9 | **Contact / Project Brief** (rework) | Convert | Multi-field brief: name, email, project type (select), budget range (select), timeline, message. Plus "Book a 15-min call" and email/WhatsApp links |

Site-wide additions:
- **Sticky "Start a project" button** in the navbar (desktop) and as a bottom bar on mobile after the hero.
- **Active section highlighting** in the navbar while scrolling.
- **Availability badge** driven by `content/site.ts` (no code change needed to switch to "Booked until March").
- **Light / dark theme** toggle respecting the system setting.
- **Downloadable CV** and an **Open Graph image** made for sharing.
- **Analytics events:** `cta_start_project`, `cta_book_call`, `project_opened`, `chat_opened`, `chat_lead_handoff`, `brief_submitted`.

---

## 7. UI / UX Design System

### Principles
1. **Clarity over decoration.** Every animation must help the eye find something. Remove floating icons that don't.
2. **One primary action per screen.** "Start a project" is purple and filled; everything else is secondary.
3. **Scannable.** Short headings, 1–2 line descriptions, bullet deliverables, numbers in results.
4. **Mobile first.** Design at 375px, then scale up. Tap targets ≥ 44×44px.

### Tokens (`app/globals.css`)

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 4%;
  --muted: 240 5% 96%;
  --muted-foreground: 240 4% 40%;
  --primary: 271 81% 56%;          /* purple-600 */
  --primary-foreground: 0 0% 100%;
  --border: 240 6% 90%;
  --radius: 0.75rem;
}
.dark {
  --background: 240 6% 10%;        /* zinc-900 (current look) */
  --foreground: 0 0% 98%;
  --muted: 240 4% 16%;
  --muted-foreground: 240 5% 65%;
  --border: 240 4% 20%;
}
```

Components use `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary` — **never** raw `bg-zinc-800` / `text-gray-400` — so the theme can change in one place.

### Typography & spacing
- Font: Poppins (400/600) via `next/font`, `display: swap`. Consider Inter for body text for readability.
- Scale: `text-sm` (meta) · `text-base` (body) · `text-xl` (card titles) · `text-3xl md:text-4xl` (section titles) · `text-4xl md:text-6xl` (hero).
- Sections: `py-20 md:py-28`, container `max-w-6xl px-4 sm:px-6`.
- A shared `<SectionHeading eyebrow title description />` replaces the repeated header markup in every section.

### Motion
- No animation library: CSS transitions/keyframes (`tailwindcss-animate`, `tailwind.config.ts`) with durations 0.3–0.7s.
- `<Reveal>` (`components/shared/reveal.tsx`) fades content in on scroll **once**, using IntersectionObserver and `[data-reveal]` styles in `globals.css`.
- Use `motion-safe:` / `motion-reduce:` variants so nothing loops or slides when the visitor asks for less motion.

### States
Every interactive element has hover, focus-visible (ring), active and disabled states. Forms show inline validation, a loading spinner on submit, and a clear success message with next steps ("I'll reply within 24 hours").

---

## 8. AI Chatbot — "Portfolio Guide"

A floating assistant in the bottom-right corner that helps visitors find what they need and turns interested visitors into leads.

### What it does
- Answers questions about **services, pricing, process, timelines, tech stack, and specific projects**.
- **Guides navigation**: replies can include action buttons such as "View case study", "See pricing", "Book a call" that scroll to the section or open the page.
- **Qualifies leads**: when a visitor describes a project, it asks for project type, budget range and timeline, then offers to pre-fill the contact form or open the booking link.
- Says **"I don't know — ask Vikram directly"** rather than inventing facts, and never commits to prices or dates beyond what's in `content/`.
- Works without AI: if the API is unavailable, it falls back to **quick-reply mode** (pre-written answers from `content/faq.ts`).

### UX
| Element | Behaviour |
|---|---|
| Launcher | Round button with chat icon, `aria-label="Open portfolio assistant"`. Optional one-time nudge bubble after 20s: "Have a project in mind? Ask me anything." (dismissed state remembered in `localStorage`) |
| Window | 380×560 panel on desktop, full-screen sheet on mobile. `Esc` closes, focus returns to the launcher |
| Welcome | Short greeting + 4 quick replies: *What services do you offer?* · *How much does a website cost?* · *Show me your AI projects* · *How do we get started?* |
| Messages | Streamed token by token, typing indicator, markdown (bold, lists, links) rendered safely |
| Actions | Buttons under assistant messages (`navigate`, `open_link`, `book_call`, `prefill_contact`) |
| Input | Auto-growing textarea, `Enter` to send, `Shift+Enter` newline, 500-char limit, disabled while streaming |
| Footer | "AI assistant — answers may be imperfect. For anything important, contact Vikram." |
| Persistence | Conversation kept in `sessionStorage` so navigating to a case study doesn't lose it |

### Architecture

```
┌─────────────── Browser ───────────────┐        ┌──────────── Server (Vercel) ────────────┐
│ ChatWidget (client)                   │        │ app/api/chat/route.ts                   │
│  └─ useChat() hook                    │  POST  │  1. Validate body (zod), cap history    │
│      • holds messages                 │ ─────► │  2. Rate-limit by IP                    │
│      • POSTs {messages}               │        │  3. Build system prompt from /content   │
│      • reads text stream              │ ◄───── │  4. client.messages.stream(...)         │
│      • parses action tags → buttons   │ stream │  5. Pipe text deltas back as a stream   │
└───────────────────────────────────────┘        └─────────────────────────────────────────┘
```

- The **API key stays on the server** (`ANTHROPIC_API_KEY`), never in client code.
- The **system prompt is generated** from `content/site.ts`, `services.ts`, `packages.ts`, `projects.ts`, `process.ts`, `faq.ts`. Update content → the bot knows it on the next deploy.
- The system prompt is static per deploy, so it is marked for **prompt caching**, which cuts cost on every message after the first.

### Server route (sketch)

The implemented version is [`app/api/chat/route.ts`](./app/api/chat/route.ts). It also checks the request origin, enables Anthropic's server-side refusal fallback, and appends an error marker so the browser can show an offline answer if a reply fails.

```ts
// app/api/chat/route.ts
import Anthropic from "@anthropic-ai/sdk"
import { z } from "zod"
import { buildSystemPrompt } from "@/lib/chat/system-prompt"
import { rateLimit } from "@/lib/chat/rate-limit"

const client = new Anthropic() // reads ANTHROPIC_API_KEY
const MODEL = process.env.CHAT_MODEL ?? "claude-opus-5-5"

const Body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) }))
    .min(1)
    .max(20),
})

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "anon"
  if (!(await rateLimit(ip))) return new Response("Too many requests", { status: 429 })

  const parsed = Body.safeParse(await req.json())
  if (!parsed.success) return new Response("Invalid request", { status: 400 })

  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 1024,
    output_config: { effort: "low" }, // short, conversational answers
    system: [{ type: "text", text: buildSystemPrompt(), cache_control: { type: "ephemeral" } }],
    messages: parsed.data.messages,
  })

  const encoder = new TextEncoder()
  const body = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
      } catch {
        controller.enqueue(encoder.encode("\n\nSorry, something went wrong. Please use the contact form."))
      } finally {
        controller.close()
      }
    },
  })

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
```

> Model choice: defaults to Claude Opus 5.5 (`claude-opus-5-5`) at low effort. For a high-traffic, cost-sensitive site, set `CHAT_MODEL=claude-haiku-5-5`. Check the refusal/fallback guidance in Anthropic's docs when upgrading the model.

### System prompt (outline)

The real prompt is generated in [`lib/chat/system-prompt.ts`](./lib/chat/system-prompt.ts); this is its shape.

```
You are the portfolio assistant for {site.name}, a {site.role}.
Your job: help visitors understand Vikram's services, work and process, and help
potential clients take the next step (contact form or booking a call).

Rules:
- Only use the facts below. If something isn't covered, say you're not sure and
  suggest contacting Vikram at {site.email}.
- Prices are "starting from" figures. Never promise a final price or deadline.
- Keep answers under 80 words unless the visitor asks for detail. Friendly, professional.
- When a visitor describes a project, ask (one at a time) for: project type, budget range,
  timeline. Then offer the contact form or booking link.
- To show a button, end your reply with an action tag on its own line, e.g.
  [[navigate:#pricing|See pricing]]  [[link:{site.bookingUrl}|Book a call]]
  [[contact|Send project details]]
- Don't discuss topics unrelated to Vikram's work; politely steer back.

# Services
{services rendered as bullet list}
# Packages
{packages}
# Selected projects
{projects: title, summary, tech, results, url}
# Process
{process steps}
# FAQ
{faq}
# Availability
{site.availability.note}
```

### Guardrails & privacy
- Per-IP rate limit (e.g. 20 messages / 10 min) with Upstash Redis in production; in-memory map in development.
- History capped at the last 20 messages, each ≤ 2000 chars.
- No personal data stored server-side. Lead details only leave the browser when the visitor submits the contact form.
- `ChatWidget` is loaded with `next/dynamic` (`ssr: false`) so it adds nothing to initial page weight until opened.
- Feature flag: `NEXT_PUBLIC_CHAT_ENABLED=false` hides the widget entirely.

---

## 9. Accessibility

Target: **WCAG 2.2 AA**.
- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`) and one `h1` per page.
- "Skip to content" link as the first focusable element.
- Visible `focus-visible` ring on every interactive element; logical tab order; mobile menu and chat window trap focus and close on `Esc`.
- Text contrast ≥ 4.5:1 (check `text-gray-400` on `zinc-900` and purple text on dark backgrounds).
- All images have meaningful `alt` text; decorative images use `alt=""`.
- Form fields have labels, errors linked via `aria-describedby`, and the success message is announced with `role="status"`.
- Chat messages container uses `aria-live="polite"`.
- Animations respect `prefers-reduced-motion`.

---

## 10. Performance & SEO

**Performance budget:** LCP < 2.0s, CLS < 0.05, INP < 200ms, JS on home page < 150 KB gzipped.
- Server Components for static sections; client JS only for interactive islands.
- Hero image with `priority` and explicit `sizes`; all project images converted to WebP/AVIF and sized correctly.
- Lazy-load the chat widget and below-the-fold animations.
- Restrict `images.remotePatterns` to the hosts actually used.

**SEO:**
- Per-page `metadata` (case-study pages via `generateMetadata` from `content/projects.ts`).
- `sitemap.ts` generated from content (includes every `/projects/[slug]`).
- JSON-LD: `Person`, `ProfessionalService` (with services and area served), `CreativeWork` for case studies, `FAQPage` for the FAQ.
- Real Google Search Console verification code in `layout.tsx`.
- Custom 1200×630 Open Graph image.

The existing [`SEO_OPTIMIZATION_REPORT.md`](./SEO_OPTIMIZATION_REPORT.md) documents what's already in place.

---

## 11. Code Standards

- **TypeScript strict**; no `any`. Content is typed via `lib/types.ts`.
- **Naming:** components `PascalCase.tsx`, hooks `use-kebab-case.ts`, content `kebab-case.ts`.
- **Component size:** aim for < 150 lines. Extract repeated markup (`ProjectCard`, `TestimonialCard`, `SectionHeading`).
- **No hard-coded content in components.** Text, links and numbers come from `content/`.
- **Styling:** Tailwind utility classes with design tokens; use `cn()` from `lib/utils.ts` for conditional classes; use `cva` variants for reusable components.
- **Links vs buttons:** navigation is `<Link>` / `<a>`; actions are `<button>`. For a styled link use `<Button asChild><Link …/></Button>`.
- **Lint & format:** ESLint (`next/core-web-vitals`) + Prettier with `prettier-plugin-tailwindcss`. Remove `ignoreDuringBuilds`.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).

---

## 12. Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local   # then fill in the values (see below)

# 3. Run locally
npm run dev                  # http://localhost:3000

# 4. Quality checks
npm run lint
npm run build
```

Requires Node.js 18.18+ (Node 20 LTS recommended).

---

## 13. Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | For chatbot | Server-only key for Claude. Never prefix with `NEXT_PUBLIC_` |
| `CHAT_MODEL` | No | Overrides the chatbot model (default `claude-opus-5-5`) |
| `NEXT_PUBLIC_CHAT_ENABLED` | No | `false` hides the chat widget (default `true`) |
| `NEXT_PUBLIC_FORMSPREE_ID` | Yes | Formspree form ID (currently hard-coded in `contactMe.tsx`) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Production | Rate limiting for `/api/chat` |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://vikrambuilds.site`, used for metadata and sitemap |

Add these to Vercel → Project → Settings → Environment Variables for production.

---

## 14. How to Update Content

| I want to… | Edit |
|---|---|
| Change availability ("Booked until March") | `content/site.ts` → `availability` |
| Add a project / case study | `content/projects.ts` (add an object; image in `public/images/`) |
| Edit About text, stats or expertise | `content/about.ts` (wrap words in `**…**` to highlight them) |
| Add a skill | `content/skills.ts` (icon must exist in `lib/icons.ts`) |
| Add a job or qualification | `content/experience.ts` |
| Change services, prices, packages or process steps | `content/services.ts` (leave `price` / `startingPrice` out to show "Custom quote") |
| Change budget / timeline options in the contact form | `content/contact.ts` |
| Add a "Book a call" button | `bookingUrl` in `content/site.ts` |
| Hide testimonials or pricing | `sections` in `content/site.ts` |
| Add a case study to a project | `caseStudy` field on the project in `content/projects.ts` |
| Add a testimonial | `content/testimonials.ts` |
| Add an FAQ | `content/faq.ts` (the chatbot and the FAQ section both pick it up) |
| Update socials / email / booking link | `content/site.ts` |
| Replace the CV | `public/images/resume.pdf` |
| Change brand color | `--primary` and `--brand` (text purple) in `app/globals.css`, for both `:root` (light) and `.dark` |
| Change hero headline / rotating titles | `content/site.ts` → `hero` (then update the share image: see `scripts/og-image.html`) |
| Change trust-strip numbers under the hero | `content/about.ts` → `stats` (`hero: true`) |

No component code needs to change for any of the above.

---

## 15. Implementation Roadmap

Each phase is one or more small PRs and leaves the site deployable.

### Phase 1 — Foundation & fixes
- [x] Fix audit bugs: "Explore Services" action, `<Link>` inside `<Button>`, missing `placeholder.svg`, Facebook URL, dead "#" live links, project descriptions vs tech
- [x] Replace Google verification placeholder (now `GOOGLE_SITE_VERIFICATION` env); restrict `remotePatterns`; remove `ignoreDuringBuilds`
- [x] Remove `@next/font`, `react-icons`, `@radix-ui/react-icons`; use lucide-react only
- [x] Fix lint errors (`next/core-web-vitals` + `next/typescript`)
- [x] Add Prettier + Tailwind plugin (landed in Phase 2 with the file moves)
- [x] Add `.env.example`; move Formspree ID to env

### Phase 2 — Content layer & structure
- [x] Create `lib/types.ts`, `lib/icons.ts` and `content/*` files; move all data out of components
- [x] Reorganize `components/` into `layout/`, `sections/`, `shared/`, `seo/`, `ui/`
- [x] Make `app/page.tsx` a Server Component; add `<Reveal>` client wrapper (About, Skills, Projects, Experience, Education are now Server Components)
- [x] Remove duplicate routes, add redirects to anchors
- [x] Prettier (`npm run format`) and skip-to-content link

### Phase 3 — Design system & UI/UX
- [x] Design tokens (`app/globals.css`) + light/dark theme toggle (`next-themes`, dark by default)
- [x] `SectionHeading`, `ProjectCard`, `TimelineCard`, `RotatingText`, shared motion presets
- [x] Rework Hero (offer-focused copy from `content/site.ts`, primary CTA, trust strip from `content/about.ts`); now a Server Component with CSS-only entrance animation
- [x] Active-section navbar, sticky mobile CTA, skip link, reduced-motion support

### Phase 4 — Freelance sections
- [x] Services, Process, Pricing, FAQ sections (FAQ uses native `<details>`, no JS)
- [x] Projects filters + `/projects/[slug]` case-study pages with `generateMetadata` and static generation
- [x] Project-brief contact form (react-hook-form with built-in validation rules, honeypot) and optional booking link
- [x] Analytics events (`data-track` attributes + `lib/analytics.ts`)
- [x] About copy rewritten for freelance clients
- [ ] **Fill in real prices, terms and booking link** (search the code for `TODO(vikram)`)

### Phase 5 — AI chatbot
- [x] `lib/chat/system-prompt.ts` built from content
- [x] `app/api/chat/route.ts` with validation, same-origin check, rate limiting, streaming, prompt caching, server-side refusal fallback
- [x] Chat UI in `components/chat/` (launcher, lazy-loaded window, quick replies, streaming, allowlisted action buttons)
- [x] Offline quick-reply fallback; feature flag; mobile full-screen sheet; lead hand-off pre-fills the contact form
- [x] Offline-mode tests: quick replies, buttons, hand-off, Escape/focus, persistence across pages
- [ ] **Add `ANTHROPIC_API_KEY` and test live conversations**: services, pricing, unknown question, off-topic, lead hand-off
- [ ] Production rate limiting with Upstash Redis (in-memory limiter is per server instance)

### Phase 6 — Polish & launch
- [x] JSON-LD for the freelance business (`ProfessionalService`), FAQ and each case study
- [x] Share image `app/opengraph-image.png` (template: `scripts/og-image.html`), theme-color per theme
- [x] axe-core (WCAG 2.2 AA + best practices), light and dark: **0 issues** on `/`, `/projects`, a case study
- [x] Removed Framer Motion (CSS + IntersectionObserver instead): home page JS 177 kB → 140 kB
- [x] Lighthouse (local `next start`): desktop 99–100 / 100 / 96 / 100; mobile 86–89 / 100 / 96 / 100. The 96 is the Vercel Analytics script 404 that only happens off Vercel
- [ ] Re-run Lighthouse on the deployed site (mobile target ≥ 90)
- [ ] Test in Safari and Firefox (only Chromium/Edge was tested)
- [ ] Deploy, then submit `https://vikrambuilds.site/sitemap.xml` in Google Search Console

---

## 16. Testing & QA Checklist

**Functional**
- [ ] Every nav link and CTA goes where it says; no 404s in the console
- [ ] Contact form validates, submits, shows success and error states
- [ ] Case-study pages render for every project slug
- [ ] Chat: streams replies, buttons work, survives page navigation, falls back gracefully when the API fails, returns 429 when rate-limited

**Responsive** — 360px, 768px, 1024px, 1440px; no horizontal scroll; tap targets ≥ 44px

**Accessibility** — keyboard-only run through the whole page and the chat; screen reader (NVDA/VoiceOver) check of hero, form and chat; axe DevTools clean

**Performance** — Lighthouse mobile ≥ 95; chat widget JS not loaded until opened

**Content** — spelling, consistent tense, prices and availability up to date

---

## 17. Deployment

Deployed on **Vercel** from the `main` branch.
1. Push to a feature branch → Vercel creates a preview URL → test with the QA checklist.
2. Merge to `main` → production deploy.
3. Security headers and image caching are configured in [`vercel.json`](./vercel.json).
4. After launch, check Vercel Analytics for CTA clicks, chat usage and form submissions; adjust copy based on what visitors actually ask the chatbot.

---

## 18. License

See [LICENSE](./LICENSE).
