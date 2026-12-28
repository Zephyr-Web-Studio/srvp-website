# Product Requirements Document
## Shri Renuka Vidya Peetha School & PU College
**Project:** Unified bilingual institutional website | **Development team:** MLI Global  
**Version:** 1.0 — Final engineering brief for review and implementation | **Date:** 27 December 2026  
**Audience:** AI coding agent, developers, designer, QA and project owner

---

## 0. Read this first: instructions to the coding agent

You are the senior full-stack engineer and UI/UX designer responsible for implementing this production-ready website. This document is the single source of truth for initial development; retain it in the repository as PRD.md. Do not treat example content, proposed defaults or optional features as verified institutional facts or client authorization.

**Before writing or changing application code:**
1. Inspect the repository, existing assets, README, package manager and any AGENTS.md/project instructions. Do not overwrite existing work or reinitialize a functioning project without approval.
2. Summarize your understanding of the product, constraints and current repository state.
3. Ask the owner the necessary unresolved questions in Section 3 in one concise, prioritized batch. Skip questions already answered. Clearly distinguish implementation blockers from information that can be supplied later.
4. Propose the route map, component architecture, dependency choices, design approach, implementation phases and any deviations from this PRD. Obtain approval before implementation.
5. Do not enable optional integrations, paid services, collect personal information or deploy to production without explicit approval. Never invent school facts. Use clearly identified preview-only placeholders for missing materials only after the owner approves that approach.
6. Implement in small, reviewable phases. After each phase, report changes, tests actually run and results, open issues and next steps. Maintain a checklist in the repository. Stop and ask when a significant design, cost, privacy, scope or infrastructure decision is unresolved.
7. Before release, check every acceptance criterion and request sign-off. Do not claim completion for untested features.

### 0.1 Requirements language
- **Confirmed:** explicitly chosen by the project owner or established in the proposal discussion.
- **P0:** required initial release functionality, subject to the final client scope and availability of approved content.
- **P1:** recommended optional features; require specific approval before implementation.
- **P2:** future work; do not implement now.
- **Proposed default:** a sensible engineering or design decision, not an instruction to purchase or a claim about the institution. Confirm material choices before coding.

## 1. Product definition

Build a single public-facing digital presence for Shri Renuka Vidya Peetha School & PU College. PU College means Pre-University education (1st PUC and 2nd PUC, corresponding to Classes 11 and 12), not a separate institution. Use one brand, one domain, one navigation hierarchy, one admission information journey and one shared set of facilities, gallery and news. Academic levels should be configured according to the actual classes and streams offered. Do not assume the institution provides Nursery, LKG, UKG, Science, Commerce, Arts or any other specific offerings.

### 1.1 Goals
- Present an established, trustworthy and premium educational identity.
- Make academic programs, admissions, institutional leadership, facilities and campus life easy to discover.
- Offer complete English and Kannada public experiences, with a persistent language preference.
- Make it easy for parents to reach the official admissions office.
- Deliver mobile-first performance, accessible interfaces and strong foundational SEO.
- Keep the codebase simple for MLI Global to maintain and extend.

### 1.2 Audience and journeys
| Audience | Primary journey |
|---|---|
| Prospective parent | Home → Academics → Admissions → contact |
| Prospective student | Academics → relevant level/PU course → eligibility → enquiries |
| Current student or parent | Home announcements → event/notice detail → approved document |
| General visitor | About → leadership → facilities/gallery → contact |
| MLI Global maintainer | Approved content → bilingual data changes → preview → review → publish |

### 1.3 Success measures
At launch, all approved routes and both languages function, no critical usability/accessibility defects remain, contact actions reach verified destinations, the site is discoverable by search engines, and the owner can demonstrate the content-update workflow. Track admission CTA clicks and traffic only if an analytics tool has been approved. No guaranteed traffic or admissions conversion targets.

## 2. Scope and decisions

| Item | Status |
|---|---|
| Single unified website including PUC as Classes 11–12 | Confirmed |
| Next.js App Router, TypeScript, Vercel deployment | Confirmed by project owner |
| Professional educational website, responsive and bilingual English/Kannada | Confirmed |
| Developer-managed updates, no institution-facing admin dashboard | Proposal-aligned |
| File-based content, no separate backend or database | Proposed default |
| next-intl for language handling; reviewed English/Kannada dictionaries | Proposed default |
| Tailwind CSS, selective shadcn/ui, Lucide React | Proposed default |
| Unified admission information and verified contact links | P0 |
| Email enquiry form via Next.js route handler | P1, pending approval |
| Analytics, WhatsApp, paid media storage, automatic translation API | P1, pending approval |

### 2.1 Scope boundaries
Include the homepage, about, academic levels (including PUC where offered), admissions information, faculty/leadership, facilities, achievements, gallery, news/events/notices and contact; basic SEO, language switching, responsive UI, hosting setup and routine content-update workflow. Additional faculty/achievement/detail routes are proposed subdivisions of existing content, not new paid modules; confirm if they affect agreed scope.

Exclude student/parent/teacher logins, ERP/LMS, fee payments, attendance/results, online examinations, full online admission applications, document uploads, client-facing CMS, mobile apps, chatbot, full academic management system, advanced SEO campaigns, and major new integrations. Do not build them without separate scope approval.

### 2.2 Commercial alignment (owner-facing, not website content)
The prior proposal discussion recorded a first-year total of ₹36,715 (₹7,500 UI/UX, ₹9,215 development/integration, ₹20,000 AWS hosting/infrastructure/support), 7–10 working days after receipt of complete materials, and approximately ₹20,000 annual renewal under the original AWS arrangement. The exact 75%/25% split is ₹27,536.25 / ₹9,178.75; a previous proposal page used rounded amounts ₹27,540 / ₹9,175. Verify payment terms with the original proposal before invoicing. These figures are context only; do not publish them or treat this PRD as a commercial amendment.
**Vercel replaces the AWS technical recommendation by owner direction.** Confirm client approval, account ownership, appropriate commercial hosting plan, limits, billing, domain renewals and revised support terms before production go-live; do not assume free/non-commercial hosting is suitable. No Docker, Nginx or AWS VPS is required for the recommended deployment. Hosting costs, third-party fees, and optional features must be explicitly approved. No new commercial commitment is created by this document.

## 3. Clarification and approval gates

The agent must ask necessary questions before implementing, not silently select from the following options.

| ID | Question | Recommended default | Needed by |
|---|---|---|---|
| Q01 | Is there an existing repository, codebase or naming convention? | New project only if none exists | Phase 0 |
| Q02 | What are the official English and Kannada names, logo, brand colours, tagline, and approved design references? | Premium navy/cream/gold direction, pending logo | Design approval |
| Q03 | Which school classes are actually offered? Which PUC streams/subject combinations, boards and affiliations are confirmed? | Configurable academic levels; no invented details | Academic content |
| Q04 | Who supplies English content, who translates Kannada, and who reviews both? | Reviewed bilingual files, optionally draft translation offline | Localization/content |
| Q05 | Is the homepage hero a static photo, short controlled carousel or video? | One strong campus photo; carousel only if approved | Design approval |
| Q06 | Should faculty profiles and achievements have separate pages or be sections? Which verified facts are available? | Separate routes if sufficient approved content | Route approval |
| Q07 | Admission CTA: contact-only or enquiry form delivered to official email? What fields/consent, recipient and retention policy? | Contact links; optional form only after explicit approval | Integration design |
| Q08 | Where are approved photographs/PDFs stored and who confirms consent to publish? Expected gallery volume? | Optimized repo assets; external storage only if needed | Content setup |
| Q09 | Confirm office phone/email, address, map pin, timings and approved social/WhatsApp links. | Hide missing actions; never use dummy live links | Contact/launch |
| Q10 | Who owns Vercel and domain, which commercial plan/budget is authorized, and has client approved replacing AWS? | Owner-managed commercial deployment subject to approval | Deployment |
| Q11 | Are analytics/Speed Insights, automated translation, maps embeds or third-party tools authorized? | Minimize third parties; link to map if embed not approved | Integration |
| Q12 | Who signs off on design, translations, content, accessibility and final release? What maintenance response expectations apply? | Named owner + institution approver | Phase 0/launch |

**Gate A:** Owner approves plan, scope and core architecture before coding. **Gate B:** Owner approves homepage/design system and route map before mass page development. **Gate C:** Approve external integrations, data collection, costs and storage before enabling them. **Gate D:** Institution approves facts, Kannada content, images, accessibility review and preview; owner approves domain/hosting before production launch. Missing P0 content blocks publication, not necessarily approved development in preview. Record decisions and date in docs/DECISIONS.md.

## 4. Information architecture and routes

Use locale-prefixed URLs consistently. Proposed canonical English entry is /en; / redirects to the chosen default/preference. Each published content route has an equivalent /kn route with the same stable slug. No independent school or college homepage/subdomain.

| Route (prefix /[locale]) | Content | Priority |
|---|---|---|
| / | Homepage | P0 |
| /about | History, mission/vision, values, leadership | P0 |
| /about/management | Leadership profiles, if separately approved | P0 conditional |
| /about/principal-message | Approved principal message, if separate | P0 conditional |
| /academics | Overview of confirmed educational levels | P0 |
| /academics/[level] | Configured school level or pre-university | P0 conditional |
| /admissions | Unified admission process, eligibility, documents, contact | P0 |
| /faculty | Approved staff categorized by level/department | P0 conditional |
| /facilities | Campus resources and infrastructure | P0 |
| /achievements | Verified accomplishments | P0 conditional |
| /gallery | Photo albums/filtering/lightbox | P0 |
| /gallery/[slug] | Album detail if needed | P0 conditional |
| /news-events | News, announcements, events and archive | P0 |
| /news-events/[slug] | Detail and approved attachments | P0 |
| /contact | Contact channels/directions | P0 |
| /privacy-policy | Approved privacy information | P0 |
| not-found | Localized 404 and links home/contact | P0 |

Main navigation: Home · About · Academics · Admissions · Campus Life (Facilities, Gallery, Achievements, News & Events) · Contact. Faculty and leadership may appear in Academics/About dropdowns. Prominent Admissions CTA and EN / ಕನ್ನಡ switcher. If a conditional page is not approved or content is absent, omit it and its navigation link rather than generating a blank route.

```mermaid
flowchart TD
    A["Shri Renuka Vidya Peetha"] --> H["Home"]
    A --> B["About"]
    A --> C["Academics"]
    A --> D["Admissions"]
    A --> E["Campus Life"]
    A --> F["Contact"]
    B --> B1["History, values and leadership"]
    C --> C1["Confirmed school classes"]
    C --> C2["Pre-University: 1st and 2nd PUC"]
    C --> C3["Faculty"]
    D --> D1["Eligibility, documents and contact"]
    E --> E1["Facilities and gallery"]
    E --> E2["Achievements, news and events"]
```

## 5. Professional UI/UX design specification

### 5.1 Visual direction
Design an original, premium educational website with genuine campus imagery, restrained academic typography, purposeful spacing and strong content hierarchy. Use professional institutional sites as inspiration for navigation and clarity, not as templates to copy. The look should be credible, warm and timeless, rather than a SaaS dashboard or generic landing page. Avoid excessive glassmorphism, bright gradients, excessive card grids, decoration-only badges, heavy animations and fake statistics.

Proposed brand tokens (confirm against official logo and contrast):
| Token | Value | Role |
|---|---|---|
| primary | #102B49 | Header, headings, primary dark surfaces |
| accent | #C5A059 | Gold accent, CTA on dark with navy text |
| background | #FFFFFF | Main canvas |
| surface | #F3F6FA | Alternating sections |
| text | #1F2937 | Body |
| muted | #475569 | Supporting text |

Typography: proposed elegant serif (Playfair Display) for English headline and Inter for body; Noto Sans Kannada or equivalent native Kannada font for the Kannada locale. Use optimized self-hosted/Next.js fonts; check font licensing and glyph coverage. Kannada text must not use an English-only font. Establish type scale, spacing tokens, content widths and contrast-tested button states in CSS variables. Aim for ~1200–1280px max content width, mobile padding around 16–24px, generous section spacing, meaningful photo crop ratios, consistent border radii and restrained shadows. No hardcoded English text in components. Use real approved institution photography; preview substitutes must be licensed/clearly marked and removed before release. Never represent unrelated stock photos as the school.

### 5.2 Responsive and accessible behavior
Mobile-first, fluid layout down to 320 CSS px; test 320, 375/390, 768, 1024, 1440. Navigation collapses into an accessible menu; desktop dropdowns support focus and Escape. Make interactive targets comfortably touchable (target 44×44px); visible focus, semantic landmarks, skip link, appropriate heading hierarchy, accessible form errors, descriptive alt text and sufficient contrast (WCAG 2.2 AA as design target; verify relevant criteria). Respect reduced motion; no scroll hijacking or autoplay video. If carousel is approved, provide pause/play or avoid autoplay; keyboard-operable controls. Lightboxes close via Escape and restore focus. Never hide crucial information behind hover alone. Test Kannada text wrapping and zoom at 200%.

### 5.3 Global layout
- Top strip: approved contact channels, locale selector.
- Header: official logo/name, sticky navigation if it does not obscure content, prominent admissions link; mobile drawer with language control.
- Inner pages: breadcrumb, descriptive H1, optional relevant photo banner, clear content hierarchy.
- Footer: logo, approved address/contact, key navigation, academic levels where confirmed, social links, privacy policy, copyright, approved developer attribution.
- Design reusable buttons, cards, headings, photo layouts, alert/notice, breadcrumbs, empty states and form controls. Provide coherent focus, hover, disabled, loading, success and error states as applicable.

## 6. Functional requirements and acceptance criteria

All P0 features must have approved bilingual copy and responsive layouts; the agent must not display unavailable institutional data as fact.

### FR-01 — Global navigation and layout (P0)
Provide consistent layout described in 5.3. All visible controls lead to working approved routes or destinations. Active route indicated; touch and keyboard navigation work; opening/closing mobile menu does not leave trapped focus or scroll lock. Locale switching retains the corresponding page and query parameters where meaningful.

### FR-02 — Homepage (P0)
Suggested section order: 
1. Hero with campus image, approved name/tagline, admissions CTA and secondary Explore Academics link.
2. Important notices/admissions strip (only when active notices exist).
3. Introduction and About link.
4. Academic journey cards showing confirmed school levels and PUC as part of the same educational pathway.
5. Institutional strengths/values or verified highlights (no fabricated counters).
6. Facilities preview using actual photos.
7. Leadership/Principal message preview if supplied.
8. Verified achievements, latest news/events and photo gallery.
9. Admission contact CTA and footer.
**Acceptance:** first viewport explains what the institution is and how to explore/admit; all cards/buttons resolve; latest content uses the relevant dates and locale; empty sections hidden gracefully; hero loads efficiently and remains legible on phones.

### FR-03 — About and leadership (P0)
Approved history, mission, vision, values, management and principal's message, recognized affiliations/statutory information where supplied. Profiles show name, role, official photo and approved biography/message. Do not imply accreditation without evidence.
**Acceptance:** approved facts match source, no dummy leaders or affiliations, accessible image descriptions, all available content translated and reviewed.

### FR-04 — Academics and faculty (P0)
Academic overview with configured levels; e.g., primary, middle, secondary and PUC only if offered. PUC content shows 1st/2nd PUC, confirmed subject combinations, eligibility, curriculum and academic activities. School content includes actual classes/curriculum, teaching approach and academic activities. Categorize faculty under the appropriate academic levels/department. Academic calendar and downloadable materials only when available.
**Acceptance:** no independent college brand or separate admissions system; each published level has bilingual details and links to unified admissions with optional interest preselection; unknown/disabled levels are absent from public navigation; missing faculty content does not generate fictional profiles.

### FR-05 — Admissions information (P0)
Display approved process, dates, eligibility, required documents, downloadable prospectus if supplied, contact office details and FAQ. Present one application information journey and allow users to identify a relevant level. Contact links use verified channels. Do not claim online admission completion. No document submission or payment.
**Acceptance:** parent finds requirements and contact in few clicks; CTA works from homepage/academic pages; outdated dates are removed or clearly marked; PDFs open/download and have descriptive labels.

### FR-06 — Optional admission enquiry form (P1)
Only after approval, include parent/guardian name, permitted contact details (phone and/or email), class/level interest, optional limited-length message and explicit privacy acknowledgment. Avoid student identifiers, uploaded documents, and sensitive details.
Use React Hook Form and Zod or equivalent; validate client and server, trim inputs, validate against configured level IDs, enforce length/body limits and consent. POST /api/enquiry (or approved server action). Server-only approved mail provider (proposed Resend) sends to fixed verified institutional inbox with a verified sender; don't use user-supplied addresses as sender. Use safe escaping, spam protection and production-safe rate limiting (distributed provider if necessary and approved; in-memory counters alone are not reliable across serverless instances). No automatic subscription; no DB by default. Do not log message bodies, contact details or secrets. Define retention and inbox access with institution before collection.
Return structured codes: 200/202 accepted by provider; 400 invalid; 429 rate limited; 503 provider unavailable; 500 unexpected. Localize friendly feedback. Guard duplicate submits; never imply successful delivery if provider only accepted the email. On failure show retry and verified contact alternatives.
**Acceptance:** server rejects invalid/oversized/spam submissions; approved test message reaches institution inbox; no fake success; keyboard/form error states tested; provider failure handled; secrets stay server-side; privacy workflow approved. No real PII in test fixtures.

### FR-07 — Facilities (P0)
Use actual approved facility photos, title and bilingual description (e.g., classroom, sports, laboratory, library only if present). Avoid implying unverified facilities.
**Acceptance:** only confirmed facilities published, accessible photo/caption, responsive layouts and working links.

### FR-08 — Gallery (P0)
Responsive album grid, categories such as Campus/Academics/Sports/Cultural only when content exists, filtering, captions and event dates. Use yet-another-react-lightbox or approved equivalent for enlarged images, next/prev and keyboard/touch interaction. Optimize thumbnails and lazy-load noncritical images; show empty state for filtered results. Prefer locally optimized assets unless volume warrants external storage. No publication of identifiable children without institution-confirmed permissions.
**Acceptance:** filters select matching albums; thumbnails and lightbox work on phone/desktop; Escape closes, focus restored, alt/captions localized; no broken image paths; media approval verified.

### FR-09 — News, events and notices (P0)
Unified feed with categories and publish dates; pinned/featured notices shown prominently, detail pages by stable slug, approved PDF attachments, upcoming/past/archive states where relevant. Use publish and expiry timestamps with Asia/Kolkata presentation; exclude draft/future/expired notices from active feeds. Keep archives as appropriate. In static-first architecture, time-sensitive visibility needs a reliable approved refresh mechanism (scheduled build, ISR with compatible caching, or server-rendered listing); document freshness guarantee and test boundary cases. Avoid adding a paid scheduler without approval; manual publish/rebuild workflow is acceptable if owner approves the limitation.
**Acceptance:** chronological listing (pinned active notices first), correct date behavior, direct links work, invalid slugs return localized 404, expired notices not shown as active under the chosen refresh policy, no unapproved files.

### FR-10 — Achievements (P0 conditional)
Approved student/institution achievement highlights with category, date, description and permitted image. Never fabricate percentages, rankings, awards or names.
**Acceptance:** validated achievements shown; hide section if none approved; no identifiable student information without authorization.

### FR-11 — Contact (P0)
Approved address, hours, admissions phone/email, click-to-call and mailto links, map/directions link. Google Maps embed only if approved and use verified location; lazy-load or click-to-load for performance/privacy. Official WhatsApp/social links optional.
**Acceptance:** verified destination for every action, responsive map embed/link, no placeholder actions or keys leaked.

### FR-12 — Language (P0)
See Section 7; covers all public UI and institutional content including navigation, metadata, notices, accessible labels, form messages, gallery text, 404 and empty states.
**Acceptance:** every published route has matching en/kn pages; locale is persistent; deep links/shareable localized URLs work; no unintended English copy in Kannada; translations approved.

### FR-13 — Technical SEO and performance (P0)
See Section 11. **Acceptance:** every indexable route has unique title/description, correct canonical, alternate locales, sitemap, semantic headings and proper HTTP status; production only indexable; no broken links; performance review complete.

## 7. Internationalization architecture

Use next-intl with Next.js App Router locale routing and structured message dictionaries. Install a version compatible with the selected Next.js release; consult official docs when scaffolding. Use locale-aware navigation helpers, server translations and narrowly scoped client providers. Prefer /en and /kn even for default locale; root redirects according to approved locale negotiation, English fallback. Locale segments are allowlisted; invalid locale must not silently create duplicate indexable pages. Set html lang correctly; Kannada reads left-to-right. Use Intl for dates/numbers with approved locale conventions and local institutional timezone.

Keep UI messages in messages/en.json and messages/kn.json. Store localized institutional records alongside stable IDs; navigation/link slugs may remain stable ASCII for both languages. Preserve current route/query on language switch; store a locale preference cookie with appropriate attributes. Avoid request-time machine translation. If automation approved, generate draft translations during publishing, have a fluent reviewer approve them, then commit stored text. No translation API calls from clients; no unauthorised AI tools or sending student data to translation providers. Official documents remain original language unless approved translated versions exist.

Require key parity and bilingual record validation in CI. During approved preview only, clearly identify missing translations and fall back to English as needed; P0 public content cannot launch with untranslated placeholders. If later optional content is available only in one language, hide that item or show explicitly labeled source-language fallback per owner-approved policy.

```mermaid
flowchart TD
    A["Visitor chooses English or Kannada"] --> B["Locale-aware navigation and cookie"]
    B --> C["/en/... or /kn/..."]
    C --> D["next-intl server configuration"]
    D --> E["UI dictionaries en.json / kn.json"]
    D --> F["Localized content records"]
    E --> G["Localized page + metadata"]
    F --> G
```

## 8. Technical architecture and stack

**Architecture:** modular monolith, static-first public pages, developer-managed content, Vercel deployment, no standalone backend/database. Use React Server Components by default; Client Components for menus, carousels, gallery/lightbox, language interactions and forms. Avoid global client provider/state unless required. Prefer explicit, typed content functions and small reusable components; do not fetch local content through an unnecessary API.

| Layer | Technology / proposed default |
|---|---|
| Framework & language | Next.js App Router + TypeScript strict mode |
| Package manager | npm (respect existing lockfile) |
| Styling and components | Tailwind CSS, selective shadcn/ui, Lucide React |
| Localization | next-intl; Noto Sans Kannada via optimized font loading |
| Animation / carousel | Motion and Embla if approved/needed; CSS transitions first |
| Gallery | yet-another-react-lightbox or approved equivalent |
| Content | JSON or trusted repository MDX, typed and schema-validated |
| Forms | React Hook Form + Zod (form only if approved); Zod for content |
| Images | next/image, optimized local WebP/AVIF, explicit sizes/aspect ratio |
| Optional email | Resend via server-side route handler |
| Source / deploy | Private GitHub repository + Vercel Git deployment |
| QA | ESLint, TypeScript, Playwright; unit tests for business logic |
| Observability | Redacted server logs, optional Vercel Analytics/Speed Insights |

Select stable compatible versions, lock dependencies, verify version-specific APIs using official docs. Do not introduce unused libraries or paid services.

```mermaid
flowchart TD
    U["Students, parents, visitors"] --> DNS["Custom domain · DNS · HTTPS"]
    DNS --> V["Vercel CDN / hosting"]
    subgraph APP["Next.js + TypeScript App Router"]
        R["Localized routing"]
        L["next-intl"]
        P["Public pages / RSCs"]
        UI["Interactive client components"]
        S["Typed content service"]
        API["Optional enquiry route handler"]
        R --> L --> P
        P --> UI
        P --> S
        UI -. Approved form only .-> API
    end
    V --> R
    S --> J["JSON / MDX and locale dictionaries"]
    S --> M["Optimized media and approved PDFs"]
    API -. Approved only .-> MAIL["Email provider"]
    MAIL --> O["Official institution inbox"]
    D["MLI Global developers"] --> G["Private GitHub repository"]
    G --> J
    G --> M
    G --> V
```

### 8.1 Runtime, caching and data flow
Statically generate stable published pages and localized detail routes where practical. Use runtime rendering/revalidation only for time-sensitive content or approved server functionality. Choose explicit caching rules and document update freshness; file-based content becomes available after build/deploy. No runtime writes to Vercel filesystem; no secrets in client bundles. If external media/CMS added later, use approved providers and access controls. Route handlers are not a separate backend. Avoid static-export-only configuration if runtime functions or locale behavior require a server.

### 8.2 Component hierarchy
```mermaid
flowchart TD
    L["Locale layout"] --> H["Header"]
    L --> P["Page content"]
    L --> F["Footer"]
    H --> M["Navigation and mobile menu"]
    H --> S["Language switcher"]
    P --> B["Hero and breadcrumbs"]
    P --> C["Academic / event / faculty / facility cards"]
    P --> G["Gallery and lightbox"]
    P --> A["Admission CTA and optional form"]
    F --> K["Quick links and contact"]
    M --> T["Shared design tokens and accessibility primitives"]
    C --> T
    A --> T
```

### 8.3 Suggested folder structure (adapt to existing repository)
```text
PRD.md
AGENTS.md                      # Agent rules derived from Section 0
README.md
docs/
  DECISIONS.md
  IMPLEMENTATION_CHECKLIST.md
  CONTENT_UPDATE.md
  DEPLOYMENT.md
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      about/
      academics/
        [level]/
      admissions/
      faculty/
      facilities/
      achievements/
      gallery/
      news-events/
        [slug]/
      contact/
      privacy-policy/
      not-found.tsx
    api/enquiry/route.ts       # ONLY if approved
    sitemap.ts
    robots.ts
    globals.css
  components/
    layout/                    # Header, Footer, Navigation, LanguageSwitcher
    home/
    academics/
    admissions/
    gallery/
    news/
    shared/                    # SectionHeading, Breadcrumbs, CTA, EmptyState
    ui/
  content/                     # Structured institution content
  i18n/                        # routing, request, navigation
  lib/                         # typed loaders, schemas, date/SEO utilities
  types/
messages/
  en.json
  kn.json
public/
  images/                      # branding, campus, facilities, gallery, events
  documents/
tests/
  e2e/
  unit/
.env.example
next.config.ts
package.json
package-lock.json
```
Use the framework-version-appropriate routing/middleware or proxy integration. Implement optional directories only if required. Include localized 404 handling for invalid slugs/locales.

## 9. Content architecture and publishing

Model every record with stable IDs; use shared factual fields and explicitly localized text. Validate file schemas and relations (unique IDs/slugs, valid academic level references, valid publication/expiry dates, local file existence, locale coverage). Use controlled taxonomies. Avoid storing private student records. Publication status defaults to draft; only approved published records are publicly exposed.

| Model | Minimum fields |
|---|---|
| Institution | official names, logo, localized introduction/history/vision/mission, verified affiliation fields |
| AcademicLevel | id, slug, sortOrder, grade range or PUC designation, enabled, localized title/overview/curriculum, approved offerings |
| CourseCombination | id, academicLevelId, subjects, eligibility, localized display name/description |
| Faculty | id, levelIds, department, verified name/role, photo, localized biography, displayOrder |
| Facility | id, slug, photos, localized title/description, publish status |
| Notice/Event | id, slug, type, category, featured, status, publishedAt, eventDate, expiresAt, cover image, attachments, localized title/summary/body |
| GalleryAlbum | id, slug, category, date, cover image, image list, localized title/description |
| MediaAsset | path, width/height, localized alt/caption, approval status (internal), source/permission record (internal) |
| Achievement | id, date, category, localized title/description, approved photo |
| Admissions | level-specific eligibility, dates, steps, documents, office contact, FAQ |
| Contact | verified phone/email/address/hours, official map URL, social links |

Example schema shape (not actual institutional content):
```ts
type Locale = "en" | "kn";
type Localized<T> = Record<Locale, T>;
type PublicationStatus = "draft" | "published" | "archived";

interface Notice {
  id: string;
  slug: string;
  status: PublicationStatus;
  featured: boolean;
  publishedAt: string; // ISO 8601 with offset
  expiresAt?: string;
  translations: Localized<{ title: string; summary: string; body: string }>;
}
```

Dates must use explicit timezone offsets; render institutional dates in Asia/Kolkata. Keep private permission records outside publicly served assets. Never use draft content in production page generation. Use approved PDF language labels; accessible alternatives for essential document information.

```mermaid
flowchart LR
    A["Institution sends approved source content"] --> B["MLI Global verifies facts and media permission"]
    B --> C["Translate and review EN/KN"]
    C --> D["Optimize assets and update typed content"]
    D --> E["Validate schemas, links and translations"]
    E --> F["Git commit / PR"]
    F --> G["Vercel preview"]
    G --> H{"Owner approves?"}
    H -->|Yes| I["Merge and publish"]
    H -->|Changes| B
```

Maintain instructions for adding events and albums, expiring notices, replacing photos, updating contacts, translation review and preview/test/deploy. The prior proposal discussion expects routine content changes generally within 24 hours of receipt of complete usable materials; confirm the service policy for Vercel. Large media migrations, new modules, redesigns and extra integrations are separate scope.

## 10. Optional API contract and environment

Only if FR-06 approved, POST /api/enquiry accepts a limited JSON payload (name, approved contact fields, configured levelId, optional message, consent, locale). Validate on server. Return e.g. { "ok": true } on provider acceptance or { "ok": false, "code": "VALIDATION_ERROR" } with safe field errors when needed. The client translates codes. Fix recipient and sender in server configuration, not request input. No sensitive response details. Provide mocked provider for tests.
Proposed environment variables:
- SITE_URL — verified canonical production URL (public, no secret).
- RESEND_API_KEY, ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL — server-only, optional.
- Approved rate-limit service credentials only if required.
Commit .env.example with variable names and dummy values, never real keys. Use separate preview/production configuration and safe test recipients. No optional service should be required for core static site build.

## 11. Non-functional requirements and SEO

### 11.1 SEO
Unique localized page metadata; route-specific canonical URL; alternate en/kn hreflang plus x-default where appropriate; sitemap containing only published canonical localized URLs; robots policy; OG metadata and approved sharing image; semantic headings and landmarks; clean stable slugs and descriptive link text. Education/School structured data must use verified names, address, contact and actual institution type; no fake ratings. Preview deployments must not be indexed; use access protection where available for unpublished content (noindex is not access control). Production domain and redirect rules require approval. Search Console setup if owner provides access. No ranking guarantees.

### 11.2 Performance
Proposed targets on representative pages in production-like tests: Lighthouse performance ≥90, accessibility ≥95, SEO ≥90; Core Web Vitals LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms at 75th percentile when field data becomes available. Lab measurements are not field guarantees. Report conditions and exceptions. Preload only critical hero asset/font where justified; explicit dimensions, lazy-load images below fold, appropriate responsive sizes, minimize client bundles, avoid heavy video and blocking third parties. Test mobile network and Kannada font rendering.

### 11.3 Security and privacy
HTTPS, appropriate response headers (CSP tested with approved embeds, referrer policy and content type protections), restricted third-party allowlists, secure secret management, dependency review, least-privilege GitHub/Vercel access, protected main branch. Never embed secrets in NEXT_PUBLIC_ variables. Sanitize any untrusted rich text and allow only safe links; repository MDX is trusted reviewed code, not public input. No authentication/data collection beyond approved form. Avoid publishing student records, private marks, personal IDs, or unapproved identifiable student photos. Remove image EXIF where appropriate. Confirm privacy notice, consent process and retention for any personal data. Monitor errors without logging PII. Back up source and approved assets; retain deployment rollback path.

### 11.4 Maintainability
Typed data, strict TypeScript, reusable components, useful naming, accessible behavior, no giant components, no premature abstractions, no unnecessary dependencies. Keep developer setup, scripts, content model documentation and Vercel setup current. Preserve existing conventions where reasonable. Do not claim lint/test/build success unless run.

## 12. Testing and definition of done

Required checks (exact commands documented in README; implement npm scripts):
- npm run lint
- npm run typecheck (tsc --noEmit or equivalent)
- npm run build
- npm run test (unit/content tests)
- npm run test:e2e (Playwright with appropriate local/preview target)

| Test ID | Acceptance test |
|---|---|
| T01 | All approved en/kn routes respond correctly; broken links absent; bad slugs/locales fail safely. |
| T02 | Locale switch retains page, selection persists, metadata/lang correct, all content keys present. |
| T03 | 320/390/768/1024/1440px layouts, both languages, no clipping or horizontal overflow. |
| T04 | Desktop/mobile menus keyboard operable; Escape, focus, skip link, contrast and zoom reviewed. |
| T05 | Academic levels are configured from verified data, PUC under unified academics, no fictional facts. |
| T06 | Every admissions CTA and contact action routes to verified destination; no unapproved features. |
| T07 | Gallery filters/lightbox/captions/navigation and lazy loading tested; missing media handled. |
| T08 | Notice order, draft/future/expiry boundaries, details, attachments and archive verified. |
| T09 | Optional form validates client/server, consent, abuse controls, error/retry and email integration using approved test data. |
| T10 | Canonicals, alternate links, sitemap, robots, OG metadata, structured data and preview indexing policy inspected. |
| T11 | Chrome, Safari/WebKit, Firefox and Edge smoke checks; note any unavailable manual browser checks. |
| T12 | Measure Lighthouse representative pages, review keyboard and screen-reader paths; document unresolved issues. |
| T13 | Content/translation reviewer confirms approved name, classes, courses, facts, contacts and media permissions. |
| T14 | Vercel preview passes, production domain/HTTPS verified after authorization, rollback and maintenance workflow documented. |

Definition of done: correct implementation, responsive UI, accessible states, bilingual content, functional/error handling, tests and documentation, owner review. Release blocked by critical functionality failures, unauthorized content or data handling, missing mandatory fields, broken locale behavior or unapproved hosting. Report any target exceptions and obtain owner sign-off.

## 13. Implementation plan

Indicative schedule: 7–10 working days after receipt of complete materials and approvals; not a commitment if content or integrations are delayed.

| Phase | Indicative days | Deliverables and gate |
|---|---|---|
| 0 Discovery | Day 1 | Repository audit, clarification questions, decisions register, agreed scope/route map (Gate A) |
| 1 Scaffold and i18n | Days 1–2 | Next.js TS, lint/typecheck/build scripts, locale routing, content schemas, shared layout, dependency lock |
| 2 Design system and homepage | Days 2–3 | Brand tokens/fonts, desktop/mobile navigation, homepage and inner-page patterns; owner review (Gate B) |
| 3 Institutional content pages | Days 4–5 | About, academics including PUC, admissions, leadership/faculty, facilities, achievements |
| 4 Gallery and notices | Days 5–6 | Albums/filter/lightbox, news/details, dates/expiry, contact/footer |
| 5 Content and integrations | Days 6–7 | Approved EN/KN content, privacy, optional services only after Gate C |
| 6 QA and optimization | Days 8–9 | SEO, accessibility, responsive tests, performance, security, fix defects |
| 7 Preview and release | Days 9–10 | Vercel preview, client sign-off, approved domain and production release (Gate D), handover |

Localization, accessibility and testing are continuous from Phase 1. Keep IMPLEMENTATION_CHECKLIST.md with requirement IDs, owner, status, evidence/test outcome and open decisions.

## 14. Vercel deployment and operations

```mermaid
flowchart TD
    A["Local development"] --> B["GitHub feature branch and PR"]
    B --> C["Lint, typecheck, build and tests"]
    C --> D["Vercel preview"]
    D --> E{"Owner and client approve?"}
    E -->|Changes| A
    E -->|Approved| F["Merge to protected main"]
    F --> G["Vercel production"]
    G --> H["Custom domain / HTTPS / smoke checks"]
    H --> I{"Healthy?"}
    I -->|Yes| J["Monitor and maintain"]
    I -->|No| K["Restore previous working deployment"]
```

Connect approved private repo to authorized Vercel project. Configure compatible framework/Node runtime, install/build settings, preview/production variables and branch protection; verify quality checks before main merge. Confirm commercial plan, billing/usage alerts and account/domain access. Keep staging content private when necessary. Check canonical domain/redirects, SSL, sitemap, contact and both languages after release. Retain previous known-good deployment and document rollback. Do not change DNS, purchase services, send real emails or publish without owner approval.

Maintenance: content updates through reviewed PRs; regular dependency/security review and link audit, monitoring approved usage/errors, review expiry and outdated admissions information, backup approved assets and source. Provide owner with concise instructions to update the website, request revisions and verify publication. Enable analytics only after privacy and cost review.

## 15. Content collection checklist and launch handover

- [ ] Official logo (vector/high-res), institution name in both languages, tagline, brand guidelines.
- [ ] History, mission, vision, leadership/principal details and approved photographs.
- [ ] Verified school classes, PUC streams/subject combinations, curriculum, board and affiliations.
- [ ] Faculty details, achievements and approved statistics, if any.
- [ ] Campus/facility/event images; publication consent/rights, especially identifiable students.
- [ ] Admissions process, dates, eligibility, documents, prospectus, FAQs and contact details.
- [ ] Official address, verified map, email, phone, timings and social links.
- [ ] English and Kannada reviewed copy; approved privacy notice and any translated documents.
- [ ] Vercel/client approval, commercial account/plan, domain/DNS access, optional integration permissions.
- [ ] Approved responsive design, validated final preview and production sign-off.

Handover deliverables: working source code and lockfile; PRD and decisions; README with local setup and commands; content/media update guide; deployment and rollback instructions; environment variable template; test/acceptance report and known limitations; approved preview/production URL when deployed. No secrets in documentation.

## 16. Start prompt for the coding agent

> Read this PRD in full and inspect the repository. Treat Shri Renuka Vidya Peetha School & PU College as one institution; PUC means 11th–12th standards. Build with Next.js App Router, TypeScript and Vercel; English and Kannada from the beginning. Do not begin coding yet. First summarize your understanding, ask the unresolved questions that materially affect the implementation, distinguish blockers from later content collection, and propose the phase-wise plan for approval. Follow the scope, architecture and acceptance criteria in this document. Avoid a separate backend, database, client admin dashboard, unapproved services or invented facts. Keep the design distinct, premium, responsive and accessible. After approval implement and verify one phase at a time.

**Document status:** final consolidated engineering brief based on the conversation and previously discussed proposal terms. Exact institutional facts, design approval, optional integrations, translation responsibilities and Vercel commercial arrangements remain open for confirmation; this is intentional, not authorization to improvise them.

