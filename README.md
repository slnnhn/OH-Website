# Ocula — Public Website

Privacy-first lifestyle support operating system for daily health behavior. Cinematic, light-first marketing site built with Next.js, three.js, GSAP, and Redux Toolkit.

**Live:** https://ocula-site.vercel.app

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, product overview, audiences, trust, demo CTA |
| `/for-users` | End-user value: support, privacy, optional devices |
| `/for-care-teams` | Between-visit visibility, permissioned summaries, workflows |
| `/for-organizations` | Program management, cohort insight, buyer segments |
| `/how-it-works` | 7-step scroll-driven flow |
| `/privacy-trust` | Principles + FAQ (FAQPage JSON-LD) |
| `/devices` | Phone-first, hardware-optional |
| `/request-demo` | Demo / sales / waitlist / partnership form |

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Tech stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- React Three Fiber + three.js (ambient hero background)
- GSAP + ScrollTrigger + Lenis (scroll animation)
- Redux Toolkit (nav state, demo form)

## Project docs

Agent workflow artifacts (handoffs, plans, audits) live in [`docs/`](docs/):

- **Handoffs** — subagent task packages with scope and acceptance criteria
- **Plans** — build and deploy plan
- **Audits** — PRD verification and orchestration log
- **Orchestration** — `orchestration/log.db` (SQLite task log)

## Deploy

Connected to Vercel as `ocula-site`. Production deploy:

```bash
npx vercel deploy --prod
```

Set `NEXT_PUBLIC_SITE_URL` in Vercel env vars when using a custom domain.
