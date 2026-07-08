---
name: Ocula Cinematic Website
overview: Build and deploy a cinematic, awwwards-style multipage marketing site for Ocula (privacy-first lifestyle support OS) using Next.js, three.js, and GSAP, orchestrated with a tiered subagent workflow and deployed to Vercel.
status: completed
live_url: https://ocula-site.vercel.app
---

# Ocula Cinematic Website — Build & Deploy Plan

## Design Direction

Synthesized from the four inspiration sources:

- **Cinematic editorial storytelling** (X Advertising): stark typography, generous whitespace, confident section pacing — adapted to a light-first canvas with occasional deeper-contrast accent moments instead of dark-dominant sections.
- **Organic calm** (Botanical Shadow): soft drifting shadow/light play and slow ambient motion — fits Ocula's "warm, calm, non-judgmental" tone requirement.
- **WebGL depth** (Awwwards homepage picks): a three.js animated background — a slow-breathing particle/gradient field suggesting daily rhythms — with subtle mouse parallax, rendered in soft light tones.
- **Clean health-platform structure** (Pathology Services shot): clinical-but-human layout, permissioned-data visual metaphors, dashboard-style product vignettes.

Brand feel: privacy-first, low-burden, human. **Light, airy palette**: warm off-white/porcelain base, soft sage/teal accent, gentle mist gradients, dark ink used only for text and small accent moments. Type: large display serif or grotesk for headlines, clean sans for body.

## Tech Stack

- **Next.js 16 (App Router), TypeScript, Tailwind CSS** — static-rendered pages for SEO, semantic HTML
- **three.js via React Three Fiber** — hero backgrounds and ambient WebGL scenes (lazy-loaded, reduced-motion and mobile fallbacks)
- **GSAP + ScrollTrigger + Lenis** — smooth scroll, pinned sections, staggered reveals, parallax
- **Redux Toolkit (RTK)** — global UI state: nav/menu state, audience-toggle persistence, demo-request form flow
- **SEO/AEO**: per-page Metadata API, OpenGraph/Twitter cards, sitemap.xml, robots.txt, JSON-LD
- **Hosting**: Vercel — https://ocula-site.vercel.app

## Pages

1. Home
2. For Users
3. For Care Teams
4. For Organizations
5. How It Works
6. Privacy & Trust
7. Devices
8. Request Demo

## Tiered Model Workflow (agent-side process only)

- **Fable 5**: architect, planner, task router, verifier, final reviewer
- **Opus**: three.js, GSAP scroll orchestration, hero animations
- **Composer / Sonnet**: boilerplate, page sections, SEO, forms, cleanup
- **Handoffs**: `docs/handoffs/<task>.md` per worker
- **Logging**: `orchestration/log.db` (SQLite task log)

## Build Phases (all completed)

1. Scaffold + design tokens + orchestration
2. Shared shell (Opus)
3. Pages in two batches (Opus + Composer/Sonnet)
4. SEO/AEO layer
5. Responsive + a11y pass
6. PRD verifier sweep + production build
7. Vercel deploy
