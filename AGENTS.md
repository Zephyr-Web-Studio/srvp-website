# AGENTS.md — Repository Rules

1. **Single Unified Institution:** Treat Shri Renuka Vidya Peetha School & PU College as one institution (1st & 2nd PUC = Classes 11–12). Never create separate school vs. college brands or admissions portals.
2. **Never Invent Facts:** Do not fabricate classes, PUC streams, board codes, exam percentages, student names, faculty bios, phone numbers, emails, or addresses. Keep unverified fields flagged `isPreview: true` / `verified: false`.
3. **No Unapproved Scope:** Do not add databases, auth/ERP/LMS, fee payments, online admission forms, document uploads, or third-party trackers/embeds without updating `docs/DECISIONS.md` and obtaining explicit approval.
4. **Language Script Hook (D-03):** Do not reintroduce `next-intl` or locale-prefixed routing unless the owner reverses D-03. Keep `Noto Sans Kannada` font loading and `#language-switcher-slot` intact.
5. **Verification Discipline:** Run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` before claiming completion. Never claim checks passed if they were not run.
