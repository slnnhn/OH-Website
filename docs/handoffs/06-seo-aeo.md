# Task 06 — SEO / AEO layer

Worker: Composer. Read `docs/handoffs/00-brand-and-copy.md` (claims policy applies to meta copy too). All 8 pages exist by the time this task runs.

## Scope

1. **Metadata audit** — every page has unique `title` + `description` (≤160 chars, plain-language, claim-safe). Root layout: `metadataBase` (env `NEXT_PUBLIC_SITE_URL` fallback `https://ocula.example.com` — single constant in `src/lib/site.ts` with site name, url, description), default OpenGraph (type website, siteName Ocula, locale en_US) and Twitter card (summary_large_image) config inherited by all pages.

2. **JSON-LD** (`src/components/StructuredData.tsx` or inline `<script type="application/ld+json">` in server components):
   - Root layout: `Organization` (name Ocula, url, description) + `WebSite`
   - Home: `SoftwareApplication` (applicationCategory HealthApplication, operatingSystem iOS/Android, description — claim-safe)
   - Privacy & Trust: `FAQPage` built from the exported `faqs` array already in that page's module
3. **sitemap** — `src/app/sitemap.ts` listing all 8 routes with sensible priorities (home 1.0, request-demo 0.9, rest 0.7)
4. **robots** — `src/app/robots.ts`: allow all, sitemap URL
5. **AEO structure check** — confirm headings across pages are question-friendly where natural (do not rewrite page copy wholesale; small heading tweaks only if a page has broken heading hierarchy)
6. **OG image** — simple generated `src/app/opengraph-image.tsx` (edge/og): porcelain background, "Ocula" Fraunces-style wordmark text + one-line positioning, sage accent. Keep it minimal.

## Acceptance

`npx tsc --noEmit`, `npm run lint`, `npm run build` clean; `sitemap.xml` and `robots.txt` present in build output. Report: files touched, deviations, verification status (<300 words, no raw logs).
