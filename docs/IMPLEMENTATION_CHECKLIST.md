# Implementation Checklist

| Requirement / Phase | Status | Evidence / Notes |
|---|---|---|
| Gate A / Decisions Register | Done | Recorded in `docs/DECISIONS.md` (D-01 to D-09) |
| Phase 1 — Scaffold (Next.js TS, Tailwind, ESLint, Vitest, Playwright) | Files written | `next-intl` intentionally skipped per D-03; awaiting workspace switch to run `npm install` & checks |
| Phase 2 — Design system, fonts, accessible Header/Footer, Homepage | Done | Navy/gold/cream tokens, Playfair/Inter/Noto Sans Kannada, static hero, mobile drawer with focus return |
| Phase 3 — About, Leadership, Principal, Academics (incl. PUC), Admissions, Faculty, Facilities, Achievements | Done | All routes data-driven with graceful conditional hiding |
| Phase 4 — Gallery + Lightbox, News/Events/Notices + Archive, Contact, Privacy Policy | Done | `yet-another-react-lightbox`, IST timezone filtering, verified-only contact actions |
| Phase 5 — Approved content, media & drop-in language script | Pending owner inputs | Currently populated with clearly marked `[PREVIEW]` placeholders |
| Phase 6 — Lint, Typecheck, Unit Tests, Build, Playwright E2E, Lighthouse | Pending execution | Cannot execute shell commands while workspace points to missing `booking_app` directory |
| Phase 7 — Vercel preview, client sign-off & production launch | Pending Gate D | Deployment guide ready in `docs/DEPLOYMENT.md` |
