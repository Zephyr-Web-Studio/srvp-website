# Content Update Guide

All public content lives in typed TypeScript modules under `src/content/` and is validated against Zod schemas in `src/lib/schemas.ts`.

## File Map

| File | Controls |
|---|---|
| `src/content/institution.ts` | Name, tagline, intro, history, mission, vision, values, logo, hero image |
| `src/content/academics.ts` | Enabled school levels + Pre-University (1st/2nd PUC) & combinations |
| `src/content/people.ts` | Management, Principal's message, and Faculty directory |
| `src/content/facilities.ts` | Campus facilities and descriptions |
| `src/content/gallery.ts` | Gallery albums, categories, captions, and photos |
| `src/content/newsEvents.ts` | Notices, news, events, `featured` pinning, `publishedAt`/`expiresAt` |
| `src/content/records.ts` | Achievements, Admissions steps/dates/FAQs, and Contact details |

## Replacing Preview Content

1. Remove `[PREVIEW]` text and set `isPreview: false` only after institutional approval.
2. Replace SVG placeholder files in `public/images/` with optimized JPG/WebP/AVIF photos (strip EXIF metadata where appropriate and confirm consent for identifiable student photos).
3. Update `src/content/records.ts` contact details and switch `phoneVerified`, `emailVerified`, `addressVerified`, `officeHoursVerified`, and `mapsVerified` to `true` **only** after verification.
4. Set `status: "published"` only for approved items; keep internal items as `"draft"`.
5. Use explicit ISO 8601 offsets (e.g., `2026-12-27T09:00:00+05:30`) for dates.
6. Run `npm run typecheck`, `npm run test`, and `npm run build` before committing / opening a PR to trigger a Vercel preview.
