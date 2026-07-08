# Task 04 — Audience pages: For Users, For Care Teams, For Organizations

Worker: Sonnet. Read `docs/handoffs/00-brand-and-copy.md` first (binding). Use shell components (`Reveal` utilities from `src/lib/`, header/footer are global). Match the visual language of the existing pages: light porcelain/mist sections, Fraunces display headlines, generous whitespace, staggered reveals. At most ONE dark (pine/ink) accent section per page. You write final copy — follow the claims policy strictly.

Shared page pattern: ~60vh intro hero (h1 + subline + relevant CTA) → content sections (semantic `<section>`, h2 headings) → closing CTA band. Every page exports `Metadata` (unique title + description ≤160 chars).

## `/for-users` — src/app/for-users/page.tsx

Goal: product feels supportive, private, useful, optional. Tone: warm, non-judgmental.

Sections:
1. Hero — e.g. "Support that fits your day." Sub: help with routines in real-life moments, private and in your control.
2. What Ocula helps with — meals, movement, medication routines, sleep, stress, social connection, family support. Chip/card grid.
3. The AI lifestyle coach — reflect, plan, small next steps; supportive and autonomy-respecting; never judgmental.
4. Your personal dashboard — routines, goals, reminders, progress, memory, devices, reports, support circle, permissions — in one place.
5. Less manual logging — connected devices can reduce manual entry; optional wearables can help hands-free; phone-first: no extra hardware required.
6. You're in control (trust block) — manage permissions, restrict sharing, correct summaries, choose connected devices; share selected updates with family, caregivers, coaches, or care teams (support circle).
7. What Ocula does not do — quiet, honest list: doesn't diagnose or treat; doesn't watch you; doesn't share without permission; doesn't require you to log everything; doesn't replace your care team.
8. CTA — "Ask your care team or program about Ocula" + secondary "Learn how sharing works" → /privacy-trust.

## `/for-care-teams` — src/app/for-care-teams/page.tsx

Goal: a workflow layer for between-visit context without added workload. Tone: clinically respectful, practical.

Sections:
1. Hero — e.g. "See what happens between visits — without the noise."
2. The problem — limited between-visit visibility, noisy remote-monitoring data, documentation burden, alert fatigue, repeated intake questions.
3. Permissioned summaries — review summaries instead of raw data; users control what's shared.
4. Workflow features grid — priority queue (who may need attention), user timeline, task coordination across team members, visit prep, draft notes and structured summaries for review, explainability ("understand why something was flagged"), role-based access, human review for sensitive outputs.
5. Boundaries — does not make autonomous clinical decisions; documentation is drafted for review, never final on its own; no raw streams to review; alerts are triaged; does not replace the EHR.
6. CTA — Request a demo + Talk to sales.

## `/for-organizations` — src/app/for-organizations/page.tsx

Goal: speak to buyers on engagement, operations, privacy, scalability. Buyer-aware but not corporate-stiff.

Sections:
1. Hero — e.g. "Scale lifestyle support without scaling noise."
2. Program management — engagement, cohort activity, workflows, roles, permissions, program performance in one dashboard.
3. Capabilities grid — cohort insights (aggregated + permissioned), admin controls, workflow automation, privacy & compliance support, multi-population support, device & workflow integration, reporting & program visibility.
4. Outcomes framing (may be the dark accent section) — helps improve engagement, reduce operational burden, coordinate care teams/coaches/support staff, track engagement/task completion/device connection, understand program performance. NO guaranteed outcomes/savings. Individual behavior is never exposed to employers or insurers.
5. Who it's for — buyer segments: clinics, provider groups, concierge practices, health plans, employers, risk-bearing organizations, lifestyle medicine programs, chronic-care programs, coaching organizations, community health programs.
6. CTA — Request a demo + Partner with us.

## Acceptance

`npx tsc --noEmit`, `npm run lint`, `npm run build` all clean. Report: files touched, deviations, verification status quoted from output (<300 words, no raw logs, no pasted code).
