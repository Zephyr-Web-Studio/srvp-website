# Language Switcher Script Integration Guide

Per `docs/DECISIONS.md` (**D-03**), the complex `next-intl` / `/en` / `/kn` routing architecture was intentionally skipped at the owner's direction so a drop-in web translation script can be added to the HTML page at launch.

## Already Prepared in the Codebase

1. **Kannada Webfont Preloaded:** `Noto Sans Kannada` is loaded via `next/font/google` in `src/app/layout.tsx` and mapped to `:lang(kn)` / `[lang="kn"]` in `src/app/globals.css`, so Kannada script renders cleanly once the script activates.
2. **Header Mount Slot:** `src/components/layout/LanguageScriptSlot.tsx` renders:
   - Desktop top strip: `<div id="language-switcher-slot" data-language-hook="desktop">...</div>`
   - Mobile drawer: `<div data-language-hook="mobile">...</div>`
3. **Script Injection Location:** `src/app/layout.tsx` has a clearly marked comment block at the end of `<body>` showing where to place `<Script strategy="afterInteractive" ... />`.

## How to Attach Your Script

1. Add your approved script tag inside `src/app/layout.tsx` using Next.js `Script` (`import Script from "next/script"`).
2. Configure the script widget to mount inside `#language-switcher-slot` (and optionally replicate/move into `[data-language-hook="mobile"]` for mobile drawers).
3. Test carefully before launch:
   - Kannada wrapping and line height across `320px`, `390px`, `768px`, `1024px`, and `1440px`
   - Official institution name, academic terms (`1st PUC`, `2nd PUC`), and legal/privacy wording accuracy
   - Keyboard accessibility and focus visibility of the injected switcher widget
   - Update `src/app/privacy-policy/page.tsx` if the translation script sets cookies or calls external servers
   - Add the script domain to any Content Security Policy (CSP) header you enable later in `next.config.ts`
