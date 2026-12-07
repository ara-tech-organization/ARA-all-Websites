# Master Prompt — ARA ChatPilot Marketing Website

Source of truth for content/structure: ARA Technologies product documentation (Google Doc, ARA ChatPilot section). This file is the build specification derived from it — use it to regenerate, extend, or hand off the site to another developer or AI agent.

## 1. Product Context

**ARA ChatPilot** is a WhatsApp Business API platform combining an AI chatbot, bulk campaign messaging, contact management, and analytics — built by **ARA Technologies**, a Thanjavur (Tamil Nadu, India) based software company.

- **Value proposition:** "Turn WhatsApp into a full customer engagement channel" — automation, campaigns, and measurable results.
- **Target audience:** E-commerce businesses, customer support teams, small businesses, lead generation teams.
- **Positioning themes:** local Thanjavur/Tamil Nadu credibility, AI automation that supports (not replaces) human judgment, real workflow problem-solving over feature-list marketing, multi-audience targeting.

## 2. Tech Stack

- **React 19 + Vite** (SPA, client-rendered)
- **React Router v7** — client-side routing across 8 pages
- **Tailwind CSS v4** (via `@tailwindcss/vite`, CSS-first `@theme` config — no `tailwind.config.js`)
- **Framer Motion** — all animation (page transitions, scroll reveals, staggered grids, accordion easing)
- **lucide-react** — the *only* icon source. No emoji, anywhere, in code or copy.
- **@fontsource/poppins** — Poppins self-hosted (400/500/600/700/800), not loaded from Google Fonts CDN (avoids external request + third-party data sharing on every page view)
- **react-helmet-async** — per-page `<title>`, meta description, canonical URL, Open Graph/Twitter tags, JSON-LD

## 3. Design System

| Token | Value | Use |
|---|---|---|
| `ink` | `#0b1220` | primary text, dark sections (footer, CTA band) |
| `ink-soft` | `#4b5566` | secondary/body text |
| `paper` | `#ffffff` | base background |
| `mist` | `#f6f8fb` | section alt background |
| `brand-500` | `#17b866` | primary accent (WhatsApp-adjacent green, not a trademark copy) — messaging/growth actions |
| `accent-500` | `#6842ff` | secondary accent — AI/automation features |

- Font: **Poppins** throughout (headings 600–800 weight, body 400–500).
- Rounded, soft-shadow SaaS aesthetic: `rounded-2xl`/`rounded-full`, `shadow-soft` / `shadow-lift`.
- Motion language: fade-up on scroll reveal (`Reveal` component), staggered grids (`StaggerGroup`/`StaggerItem`), smooth height-animated FAQ accordions, animated mobile nav, cross-fade route transitions. Respects `prefers-reduced-motion`.
- Never use emoji as UI content, bullet markers, or in copy — use `lucide-react` icons exclusively for all iconography (including social links, which use text + `ArrowUpRight` since Lucide has no brand/logo glyphs).

## 4. Information Architecture (8 routes)

1. `/` — Home
2. `/features` — Features
3. `/how-it-works` — How It Works
4. `/use-cases` — Use Cases
5. `/about` — About Us
6. `/contact` — Contact Us
7. `/privacy-policy` — Privacy Policy
8. `/terms-of-service` — Terms of Service

Every inner page follows: **Hero (H1 + intro) → body sections (H2/H3) → FAQ (H4 accordion, schema-marked) → closing CTA band.**

### 4.1 Home (`/`)
- H1: "ARA ChatPilot — Your WhatsApp Business API Platform, Powered by AI"
- Intro: "One WhatsApp Business Tool. Every Conversation Handled."
- "What Makes ARA ChatPilot Different" — 4 pillars: AI chatbot trained on the business, bulk messaging at scale, WhatsApp CRM, analytics/reporting
- "Built for the Way Businesses Actually Use WhatsApp"
- "From Setup to Results in Five Steps" — Connect → Train → Engage → Campaign → Measure
- "Trusted in Thanjavur, Built for Businesses Everywhere"
- "How ARA ChatPilot Compares"
- FAQ (6 Q&A) + FAQPage schema
- Closing CTA: "Ready to Put WhatsApp to Work for Your Business?"

### 4.2 Features (`/features`)
Full feature catalogue: AI-Powered WhatsApp Conversations, AI Chatbot (24/7), Knowledge Base training, unified WhatsApp inbox, Contact Management, Contact Segmentation, WhatsApp Campaigns, Message Templates, Campaign Analytics, Customer Engagement Analytics, Dashboard & Business Analytics, Real-Time Statistics, Quick Access Workspace, Billing & Settings, "Built for Every Kind of WhatsApp Use Case". FAQ (5 Q&A). Closing CTA.

### 4.3 How It Works (`/how-it-works`)
7 numbered steps (Connect API number → Train AI/Knowledge Base → AI + human handoff → Organize contacts → Create & send campaigns → Track delivery/reads/replies → Review & grow), "A Typical Week With ARA ChatPilot", "Built to Work Without a Technical Team". FAQ (6 Q&A). Closing CTA.

### 4.4 Use Cases (`/use-cases`)
E-Commerce, Customer Support, Lead Generation, Small Business Marketing, Multi-Team businesses, CRM use case, "Not Sure Which Use Case Fits Your Business?". FAQ (5 Q&A). Closing CTA.

### 4.5 About (`/about`)
"Where It Started", "Why We Built It Ourselves", "How We Approached the Build" (Discover/Design/Develop/Deploy/Support & Scale), "What We Believe", "Backed by ARA Technologies", "Built in Thanjavur, Used Beyond It". Closing CTA.

### 4.6 Contact (`/contact`)
"Get in Touch" (Book a Demo / Chat With Us / Send Us a Message — contact form), "Reach ARA Technologies Directly". FAQ (4 Q&A). Closing CTA.

### 4.7 Privacy Policy / 4.8 Terms of Service
Standard legal copy scoped to what ARA ChatPilot actually collects (WhatsApp Business number & messaging data, customer contact data, Knowledge Base content, usage data, communication data) — sourced verbatim from the doc.

## 5. SEO — "Google Concern" Checklist

This is the section that matters most for organic discoverability. Every item below must be true of the shipped site:

- **Per-page `<title>` and meta description** (unique per route, via `Seo.jsx` + `react-helmet-async`) — titles pattern: `{Page Title} | ARA ChatPilot`.
- **Canonical URL** on every page (`<link rel="canonical">`) to prevent duplicate-content issues.
- **Open Graph + Twitter Card tags** on every page for correct link previews when shared.
- **Structured data (JSON-LD)**, matching the doc's own recommendation:
  - `Organization` schema (site-wide, in footer or root)
  - `SoftwareApplication` schema on the homepage
  - `FAQPage` schema on every page that has an FAQ accordion (Home, Features, How It Works, Use Cases, Contact)
  - `BreadcrumbList` schema on every inner page
- **Semantic HTML & heading hierarchy** — exactly one `<h1>` per page, logical H2→H3→H4 nesting matching the outline above (never skipped or decorative).
- **`robots.txt` + `sitemap.xml`** in `/public`, sitemap referenced from `robots.txt`.
- **Descriptive `alt` text** on every meaningful image; decorative icons/images use `aria-hidden="true"`.
- **Internal linking** — every page links to at least 2–3 other relevant pages in body copy or CTAs (per the doc's "extensive internal linking" strategy), not just the nav/footer.
- **Performance for Core Web Vitals**:
  - Self-hosted Poppins (no external font request, no render-blocking `@import`)
  - Code is a single small SPA bundle; images should be served in modern formats and lazy-loaded below the fold
  - Animations use `transform`/`opacity` only (GPU-cheap), respect `prefers-reduced-motion`
- **Mobile-first responsive layout** — Google is mobile-first-index; every breakpoint from 360px up must be tested.
- **Crawlable links** — all navigation uses real `<a>`/React Router `<Link>` elements (never JS-only `onClick` navigation) so links are followable without executing JS.
- **No orphan pages** — Terms/Privacy are linked from the footer on every page.

## 6. Content Source & Fidelity

All marketing copy (headlines, body paragraphs, FAQ questions & answers, CTA text) must be pulled verbatim or near-verbatim from the ARA ChatPilot section of the source Google Doc — this is SEO-researched copy with deliberate keyword placement, not to be freely rewritten. Structural/UI copy (button micro-copy, aria-labels, nav labels) may be authored freely to fit the design system.

## 7. Non-Negotiables (recap)

- React (Vite), not Next.js/other frameworks.
- Poppins font, self-hosted.
- Framer Motion for all animation; must feel smooth, not jarring.
- lucide-react is the only icon library — zero emoji anywhere.
- SEO structured data + meta implemented on every route, not just the homepage.

## 8. Known Gaps — Needs Owner Follow-Up

The site was built from a full verbatim extraction of the doc, with two confirmed exceptions:

- **Terms and Conditions is drafted, not sourced.** The source doc has no ToS page for ChatPilot
  (only ARA Social Forge has one). A `/terms-and-conditions` page was added at the user's request
  with standard SaaS terms scoped to what ARA ChatPilot actually does (WhatsApp Business API
  platform, AI chatbot, campaigns) — but it is original drafted text, not sourced from the doc, and
  needs legal review before launch, same as the back half of the Privacy Policy below.
- **Privacy Policy — second half is drafted, not sourced.** The doc's Privacy Policy page cuts off
  mid-sentence in "Communication Data" (a hard length limit in the doc-fetch pipeline, confirmed
  via 8+ retry attempts). Everything from that point on — How We Use Your Information, How We
  Share Information, Data Storage and Security, Data Retention, Your Rights and Choices, Cookies
  and Tracking, Children's Privacy, Changes to This Policy, Contact Us — was written to match the
  page's tone and the product's actual data practices, but is **not verbatim from the source doc**
  and has not had legal review. Treat `/privacy-policy` as a draft to be reviewed by counsel before
  the site goes live.
- **Contact page placeholders.** Phone number, office address, and business hours on `/contact`
  are placeholders in the source doc itself (never filled in) and remain placeholders on the site
  ("available on request"). Fill these in with real values before launch.
