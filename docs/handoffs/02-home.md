# Task 02 — Home page (`src/app/page.tsx`)

Worker: Opus. Read `docs/handoffs/00-brand-and-copy.md` first (binding). Use the shell infrastructure from Task 01: `<Reveal>`/`useReveal`, `AmbientBackground`, Lenis is global. This is the flagship cinematic page — awwwards-caliber pacing, but calm and light.

## Structure (in order, all semantic `<section>` with aria-labelledby headings)

1. **Hero** — full-viewport. `AmbientBackground` behind. `h1` in huge Fraunces display type, e.g. "Support for the moments your health actually happens." Subline: lifestyle support OS positioning — helps people follow through on daily routines, private by design, with permissioned summaries for care teams. Two CTAs: "Request a demo" (pine pill) + "See how it works" (ghost → /how-it-works). Small trust line: "Private by design. You control what's shared." Slow staggered word/line reveal on load; gentle parallax on scroll-out.

2. **Problem** — editorial statement section. Large display sentence that reveals line by line on scroll (pinned or scrub): daily health routines happen outside appointments; users need help in the moment; manual logging is a burden; care teams lack between-visit context; organizations need engagement without surveillance. 4–5 short supporting cards or a stacked list, staggered reveal. Background: porcelain → subtle transition into mist.

3. **Product overview** — the 7 modules (Mobile app, AI lifestyle coach, Personal dashboard, Connected devices, Optional wearables, Care-team dashboard, Privacy & consent controls). Bento-style grid or horizontal-scroll cards (pinned section with GSAP scrub on desktop, vertical stack on mobile). Each: name, one value sentence (user+buyer value, never implementation). Use simple inline SVG glyphs or typographic numerals — no stock imagery.

4. **How it works (teaser)** — 5 steps: set goals & permissions → platform supports routines in daily life → review & correct summaries → care teams get permissioned summaries & tasks → organizations manage engagement & workflows. Vertical timeline with scrub-driven progress line. CTA link to /how-it-works.

5. **Who it helps** — audience chips/cards: End users, Care teams, Coaches, Employers, Health plans, Program operators, Concierge clinics, Families & caregivers. First three link to their pages.

6. **Buyer outcomes** — THE one dark accent section (pine or ink bg, porcelain text). Grid of outcomes: improved engagement, less manual logging burden, better between-visit visibility, clearer care-team priorities, reduced alert fatigue, documentation-ready summaries, privacy-preserving program insight, more scalable support workflows. Phrase as "helps/supports" — never guaranteed outcomes.

7. **Trust & privacy** — light again (mist). Headline like "Trust by design." 5–7 short principles: users control sharing; summaries over raw data; sensitive media minimized; role-based access; users can correct or restrict remembered context; care teams see only what users and programs permit; audit logs support accountability. Link CTA → /privacy-trust.

8. **Final CTA** — big display headline + "Request a demo" primary, "Talk to sales" secondary (both → /request-demo). Calm, generous whitespace.

## Rules

- Copy: obey claims policy in 00 strictly; plain, warm, concise. You write final copy.
- One `h1` only (hero). `h2` per section.
- Motion: reduced-motion users get static, fully-visible content. Mobile: no pinned horizontal scroll — stack.
- Export `Metadata`: title "Ocula — Lifestyle Support Operating System for Daily Health Behavior" (page uses default template ok), meta description ≤ 160 chars.

## Acceptance

`npx tsc --noEmit` + `npm run lint` + `npm run build` clean. Report files touched, deviations, verification output (<300 words, no raw logs).
