# Task 05 — Privacy & Trust, Devices, Request Demo pages

Worker: Composer. Read `docs/handoffs/00-brand-and-copy.md` first (binding). Use shell components/utilities; match existing pages' visual language (light, editorial, calm reveals). Every page: semantic sections, one h1, unique `Metadata` export.

## `/privacy-trust` — src/app/privacy-trust/page.tsx

Privacy is THE differentiator. Calm, transparent, confident.

1. Hero — e.g. "Trust by design." Sub: you decide what's captured, remembered, and shared.
2. Principles grid (10): user control; consent-based capture; permissioned sharing; role-based access; summaries over raw data; user-editable memory; sensitive media minimization; auditability; human review where needed; export, deletion, and restriction workflows where supported. Each: short title + 1 sentence.
3. FAQ — accordion (native `<details>/<summary>` styled, so it's semantic + crawlable). Questions and honest answers:
   - Does Ocula record everything? (No — capture is consent-based and minimized; you choose what's on.)
   - Can I turn features off? (Yes — permissions, devices, and sharing are user-controlled.)
   - Do care teams see raw camera or audio? (No — care teams receive permissioned summaries, not raw feeds.)
   - Can I correct AI-generated summaries? (Yes — memory and summaries are reviewable and editable.)
   - Can my employer or insurer see my individual behavior? (No — organizations see aggregated, permissioned program insight, not individual behavior.)
   - Is Ocula a diagnostic device? (No — it supports daily routines and care workflows; it doesn't diagnose or treat.)
   - Does Ocula replace professional judgment? (No — it supports clinicians, coaches, and caregivers.)
4. CTA band — "Have a security or privacy question? Contact us" → /request-demo (secondary: Request a demo).

Note for later SEO task: FAQ content will be mirrored in FAQPage JSON-LD — keep Q/A text in an exported constant array (`faqs: {question, answer}[]`) so it can be reused.

## `/devices` — src/app/devices/page.tsx

Hardware is optional; phone-first.

1. Hero — e.g. "Your phone is enough. Everything else is optional."
2. Device categories (cards): Mobile app (the core experience — everything works phone-only); Connected health devices (reduce manual logging: supported meters, scales, cuffs, trackers); Wearables (optional hands-free reminders and quick check-ins); Optional smart glasses (an optional support surface — not the product); Phone sensors where permitted (with consent, help reduce manual entry).
3. Positioning band — phone-only workflows fully supported; devices reduce burden, never gatekeep; availability may vary by program and organization.
4. CTA — "Ask your program what's supported" + Request a demo.

## `/request-demo` — src/app/request-demo/page.tsx

Conversion page. Two-column on desktop: left = value recap, right = form.

1. h1 "Request a demo" + short sub (see Ocula for your program; we'll tailor the walkthrough to your organization).
2. Left column: 3–4 bullets (see the care-team and organization dashboards; explore privacy and consent controls; discuss your program's populations and workflows) + alternate paths: "Talk to sales", "Join the waitlist", "Partner with us" as mailto/anchor variants of the same form intent (a select field for intent is fine).
3. Form ("use client", RTK `demoRequestSlice` from `src/store/`): fields — full name, work email, organization, role (select: clinic/provider group, health plan, employer, coaching program, concierge practice, other), organization type intent (demo / sales / waitlist / partnership), message (optional). Client-side validation (required fields, email format). On submit: simulate async (no backend) → success state ("Thanks — we'll be in touch shortly."). Accessible labels, error text tied via aria-describedby.
4. Quiet reassurance line: we'll only use your details to respond to your request.

## Acceptance

`npx tsc --noEmit`, `npm run lint`, `npm run build` all clean. Report: files touched, deviations, verification status (<300 words, no raw logs, no pasted code).
