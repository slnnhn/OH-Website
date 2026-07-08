# Ocula Website — Project Documentation

This folder contains agent workflow artifacts from the tiered build process.

## Structure

| Path | Purpose |
|------|---------|
| [`handoffs/`](handoffs/) | Task handoff packages ("skills") — scope, design tokens, acceptance criteria for each subagent worker |
| [`plans/`](plans/) | Build and deploy plan |
| [`audits/`](audits/) | PRD verification report and orchestration task log |
| [`../orchestration/log.db`](../orchestration/log.db) | SQLite source-of-truth for task dispatch, merge, and verification |

## Handoff index

- `00-brand-and-copy.md` — binding brand, claims policy, design system (read first for any task)
- `01-shell.md` — nav, footer, WebGL background, GSAP/Lenis, RTK store
- `02-home.md` — Home page
- `03-how-it-works.md` — How It Works page
- `04-audience-pages.md` — For Users, Care Teams, Organizations
- `05-privacy-devices-demo.md` — Privacy & Trust, Devices, Request Demo
- `06-seo-aeo.md` — Metadata, JSON-LD, sitemap, robots, OG image

## Live site

https://ocula-site.vercel.app
