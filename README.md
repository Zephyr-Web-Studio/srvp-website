# Shri Renuka Vidya Peetha School & PU College — Website

Unified institutional website built with **Next.js App Router**, **TypeScript (strict mode)**, and **Tailwind CSS**, ready for **Vercel** deployment.

## Architecture Decisions

- **Unified School + PU College:** Pre-University (1st & 2nd PUC = Classes 11–12) shares one brand, navigation, gallery, notices feed, and admissions journey.
- **No Backend / Database / CMS:** File-based typed content under `src/content/` validated with Zod schemas at build/test time.
- **Deferred Language-Switcher Script (`docs/DECISIONS.md` D-03):** Per owner direction, `next-intl` and `/en` / `/kn` routing were skipped so the owner can attach a drop-in HTML translation script at launch. `Noto Sans Kannada` is preloaded and `#language-switcher-slot` is reserved in the header.
- **Preview Placeholders Only:** All unverified school facts, classes, streams, portraits, and contact links are explicitly marked `[PREVIEW]` and unverified `tel:` / `mailto:` / map links are hidden.

## Commands

```bash
npm install
npm run dev          # Start local dev server
npm run lint         # ESLint check
npm run typecheck    # TypeScript strict check
npm run test         # Vitest unit & content integrity tests
npm run build        # Production Next.js build
npm run test:e2e     # Playwright smoke checks (run after `npx playwright install`)
```

## Key Documentation

- [docs/DECISIONS.md](docs/DECISIONS.md) — Approved decisions and deviations from the PRD
- [docs/IMPLEMENTATION_CHECKLIST.md](docs/IMPLEMENTATION_CHECKLIST.md) — Phase-by-phase tracking checklist
- [docs/LANGUAGE_SCRIPT_INTEGRATION.md](docs/LANGUAGE_SCRIPT_INTEGRATION.md) — Where to attach the drop-in translation script
- [docs/CONTENT_UPDATE.md](docs/CONTENT_UPDATE.md) — How to replace `[PREVIEW]` data, photos, and notices
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Vercel preview, production, and rollback checklist
# srvp-website
