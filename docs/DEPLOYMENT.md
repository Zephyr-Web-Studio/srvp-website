# Vercel Deployment & Operations Guide

## Environment Variables

Configure in Vercel project settings (never commit real secrets):

| Variable | Preview | Production | Purpose |
|---|---|---|---|
| `SITE_URL` | Preview URL | `https://<verified-domain>` | Canonical URL, OpenGraph, sitemap |
| `NEXT_PUBLIC_SITE_ENV` | `preview` | `production` | Keeps previews `noindex`; enables indexing only in production |

## Release Steps

1. Run local checks: `npm run lint && npm run typecheck && npm run test && npm run build`.
2. Push to a feature branch and open a PR into protected `main`.
3. Inspect the Vercel Preview deployment across desktop and mobile.
4. Confirm Gate D sign-off: verified facts, media consent, language script accuracy, commercial Vercel plan/ownership, and domain/DNS access.
5. Merge to `main` to deploy to Production, verify HTTPS, sitemap, robots, and every contact action.
6. **Rollback:** Restore the previous known-good deployment directly in the Vercel Deployments dashboard.

## Notice Expiry Freshness

Active notices are filtered by `Asia/Kolkata` timestamps at render/build time. In a static-first setup with no paid scheduler, trigger a Vercel redeploy whenever time-sensitive notices need to expire or go live immediately.
