# Ocula — Shared Brand, Copy, and Design System Handoff

Read this before any implementation task. All other handoff packages reference this document.

## Company

Ocula is a privacy-first lifestyle support operating system for daily health behavior. It helps people follow through on health routines (meals, movement, medication routines, sleep, stress, social connection, family support) in real-life moments, and gives care teams and organizations permissioned summaries instead of raw data overload.

It is NOT: a diagnostic device, a replacement for clinicians/coaches, a surveillance product, a hardware product, or a generic wellness app.

## Audiences

1. End users and families (enrolled through clinics, coaches, employers, insurers, concierge practices, chronic-care programs)
2. Care teams (providers, coaches, care coordinators, diabetes educators, lifestyle medicine teams)
3. Organizations (employers, health plans, risk-bearing orgs, program operators, concierge programs)
4. Support circles (family, caregivers, accountability partners)

## Product modules (describe by value, never by implementation)

Mobile app · AI lifestyle coach · Personal dashboard · Connected devices · Optional wearables (incl. optional smart glasses — never required) · Care-team dashboard · Organization dashboard · Privacy & consent controls · Permissioned summaries · Workflow support · Support circle

## Tone

Clear, warm, trustworthy, calm, practical, human, buyer-aware, privacy-conscious, clinically respectful, non-judgmental. Plain language. Never reads like an engineering doc.

**Prefer**: support, routines, daily moments, between visits, lifestyle support, helpful nudges, permissioned summaries, user control, care-team visibility, support circle, shared with permission, workflow-ready insight, trust by design.

**Avoid**: surveillance, monitoring everything, raw data capture, compliance enforcement, automated medical decisioning, always-on recording, behavior policing, patient scoring, replacing doctors, fully automated care, real-time medical decision-making.

## Claims policy (STRICT)

MAY say the product: helps support daily lifestyle routines; helps users remember, reflect, and follow through; helps reduce manual logging burden; helps care teams understand between-visit context; turns device and behavior signals into summaries; supports coaching and care coordination workflows; supports documentation-ready summaries for review; supports privacy, consent, and user control; helps organizations scale lifestyle support and understand engagement.

MUST NOT say the product: diagnoses/prevents/treats disease; guarantees adherence, outcomes, or cost savings; replaces medical care, clinicians, coaches, or caregivers; continuously monitors users; detects all behaviors perfectly; sends raw camera/microphone data to care teams by default; lets employers or insurers monitor individual behavior; automatically bills or documents without review; makes autonomous medical decisions.

No AI-architecture talk (model routing, knowledge graphs, prompts, pipelines). No fear-based chronic disease messaging. Wearables/glasses always framed as optional.

## Design system

Light, airy, cinematic, awwwards-caliber. Editorial typography, generous whitespace, calm organic motion.

### Tokens (already defined in `src/app/globals.css`, Tailwind v4 `@theme`)

- Tailwind color classes: `porcelain` #FAF8F4 (base bg), `mist` #EEF2EE (alt section bg), `cloud` #F3F1EC, `sage` #5E8D7C (accent), `sage-soft` #D8E5DD, `pine` #2F5D50 (deep accent, buttons, small dark moments), `ink` #1C2321 (text), `ink-soft` #55625D, `ink-faint` #8A958F, `line` #E2DED6 (borders)
- Fonts: `font-display` = Fraunces (headlines, large editorial type), `font-sans` = Inter (body, UI)
- Dark sections are ACCENT moments only (e.g. one pine/ink section per page max); the site is light-first.

### Motion rules

- GSAP + ScrollTrigger for reveals/pins/parallax; Lenis for smooth scroll (shared utilities in `src/lib/` once shell task lands)
- Slow, breathing, organic easing (`--ease-out-expo`, long durations); nothing jarring or fast
- All motion respects `prefers-reduced-motion` (CSS kill-switch already in globals.css; JS must also check)
- three.js/R3F scenes: lazy-load, light tones, graceful static fallback on mobile/low-power

### Code conventions

- Next.js App Router, TypeScript, Tailwind v4 utility classes (no CSS modules)
- Semantic HTML required: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, one `h1` per page, ordered heading levels
- Server components by default; `"use client"` only where animation/state requires it
- Shared components in `src/components/`, hooks/utilities in `src/lib/`, RTK store in `src/store/`
- Every page exports Next.js `Metadata` (title, description)

## Site map

`/` Home · `/for-users` · `/for-care-teams` · `/for-organizations` · `/how-it-works` · `/privacy-trust` · `/devices` · `/request-demo`

Primary nav: Home, For Users, For Care Teams, For Organizations, How It Works, Privacy & Trust, Devices + `Request Demo` CTA button.

## CTAs

Primary: Request a demo, Talk to sales, Join the waitlist. Secondary: See how it works, Learn about privacy, Explore use cases. User-facing: Ask your care team or program about access.
