# Task 03 — How It Works page (`src/app/how-it-works/page.tsx`)

Worker: Opus. Read `docs/handoffs/00-brand-and-copy.md` first (binding). Use shell utilities (Reveal, Lenis global). Cinematic scroll-driven sequence page.

## Structure

1. **Intro hero** (not full-viewport; ~70vh) — `h1` "How Ocula works", subline: plain-language promise: support in daily life, user control, useful summaries for the people you choose.

2. **The 7-step flow** — the core of the page. A scroll-driven cinematic sequence: each step gets a generous panel; on desktop use a pinned progress rail / step counter (01–07) with GSAP scrub; mobile: clean vertical stack with reveals. Steps:
   1. Users set goals and permissions — you decide what Ocula helps with and who can see what.
   2. Users connect supported devices, if relevant — optional; the phone app alone works.
   3. The platform helps identify routine patterns, with permission.
   4. The AI lifestyle coach supports the next step — reflect, plan, small nudges. Supportive, never judgmental.
   5. Users review, correct, or restrict summaries — memory is editable.
   6. Care teams receive role-appropriate, permissioned summaries and tasks.
   7. Organizations manage programs, engagement, and workflows.
   Each step: numeral, short title, 1–2 sentence body, simple abstract visual (typographic/SVG/gradient shape — no dashboards screenshots needed).

3. **What stays in your control** — brief 3-column band: review & correct, choose what's shared, turn things off.

4. **Boundaries note** — quiet section: Ocula supports daily routines and care workflows; it does not diagnose, treat, or replace medical care; care teams review summaries, not raw feeds.

5. **CTA band** — "See it in your program" → Request a demo + secondary "Learn about privacy" → /privacy-trust.

## Rules

- NO internal architecture: no model routing, knowledge graphs, prompts, sensor pipelines, backend diagrams, no perfect-detection claims.
- Semantic sections, one h1, Metadata export (title "How It Works", description ≤160 chars).
- Reduced-motion + mobile: fully readable static fallbacks.

## Acceptance

`npx tsc --noEmit` + `npm run lint` + `npm run build` clean. Report files touched, deviations, verification output (<300 words, no raw logs).
