# Task 01 — Shared Shell: nav, footer, WebGL background, motion utilities, RTK store

Worker: Opus. Read `docs/handoffs/00-brand-and-copy.md` first — tokens, tone, and conventions are defined there and are binding.

## Scope

Build the shared site shell and animation infrastructure. Do NOT build page content; leave `src/app/page.tsx` as a minimal placeholder (hero-less) that other tasks will replace.

### 1. RTK store (`src/store/`)

- `store.ts` (configureStore), `hooks.ts` (typed useAppDispatch/useAppSelector)
- `uiSlice.ts`: `menuOpen: boolean`, `audience: 'users' | 'care-teams' | 'organizations' | null` (persisted preference for audience-aware CTAs)
- `demoRequestSlice.ts`: form field state + `status: 'idle' | 'submitting' | 'success'` (used later by Request Demo page)
- `src/components/Providers.tsx` ("use client"): Redux Provider wrapper, mounted in `src/app/layout.tsx` inside `<body>`

### 2. Motion utilities (`src/lib/`)

- `SmoothScroll.tsx` ("use client"): Lenis instance wired into GSAP ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` + gsap ticker). Skip Lenis entirely when `prefers-reduced-motion`.
- `useReveal.ts` or a `<Reveal>` component: reusable GSAP scroll-triggered reveal (fade/rise/stagger, opts for delay/y/duration) used by all pages. Must no-op under reduced motion (content stays visible — never hidden without JS).
- `gsap.ts`: single place that registers ScrollTrigger plugin.

### 3. three.js ambient background (`src/components/webgl/`)

- `AmbientBackground.tsx`: R3F canvas, fixed/absolute behind hero content. A slow-breathing organic field in LIGHT tones — soft sage/porcelain gradient blobs or a gently drifting particle field suggesting daily rhythms; subtle mouse parallax. Think "botanical light through a window", calm and airy. NOT dark, NOT techy.
- Lazy-load via `next/dynamic` (`ssr: false`); render a static CSS gradient fallback while loading, under reduced motion, and on `navigator.hardwareConcurrency <= 4` or small screens if perf demands.
- Keep it cheap: one canvas, low DPR cap (1.5), no postprocessing chains.

### 4. Header/nav (`src/components/SiteHeader.tsx`)

- Semantic `<header><nav>`: logo wordmark "Ocula" (font-display), links: Home, For Users, For Care Teams, For Organizations, How It Works, Privacy & Trust, Devices; `Request a demo` pill button (pine bg, porcelain text) → `/request-demo`
- Desktop: slim translucent bar (porcelain/80 + backdrop-blur), hides on scroll down / reveals on scroll up (GSAP)
- Mobile: hamburger → full-screen overlay menu (menuOpen from RTK), staggered link reveal, large display type; accessible (aria-expanded, esc to close, focus trap not required but links focusable)
- Active route highlighted (usePathname)

### 5. Footer (`src/components/SiteFooter.tsx`)

- Semantic `<footer>`: large "Ocula" display wordmark, nav columns (Product: How It Works, Devices, Privacy & Trust; Audiences: For Users, For Care Teams, For Organizations; Company: Request Demo), short one-line positioning sentence, disclaimer line: "Ocula supports daily routines, coaching, and care coordination. It does not diagnose, treat, or replace medical care." Copyright.
- Background: `mist` with `line` top border. Calm, editorial.

### 6. Layout integration

- Update `src/app/layout.tsx`: Providers > SmoothScroll > SiteHeader > `<main className="flex-1">{children}</main>` > SiteFooter. Keep existing fonts/metadata.
- `src/components/PageTransition.tsx` optional; skip if it risks complexity.

## Acceptance criteria

- `npm run build` and `npx tsc --noEmit` pass clean; `npm run lint` clean
- No hydration warnings pattern (no window access during render; guard in effects)
- Reduced-motion: site fully usable, content visible, no Lenis
- Report back: files created, any deviations, build output summary
