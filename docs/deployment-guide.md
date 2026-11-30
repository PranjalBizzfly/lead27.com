# Deployment Guide

## Before you deploy
1. **Confirm the domain.** https://lead27.com currently serves an unrelated app ("Lead27 — Prospect Intelligence Platform"). Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin.
2. Add the imprint and privacy controller details (`/imprint`, `/privacy` in `src/content/pages.ts`).
3. Fill `src/content/verified.ts` with official records and assets (in `public/`).

## Environment variables
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, used for metadata, sitemap and JSON-LD |
| `CONTACT_WEBHOOK_URL` | Receives contact submissions as JSON (CRM, email or automation endpoint) |
| `NEWSLETTER_WEBHOOK_URL` | Receives newsletter sign-ups as JSON |

## Build and run
```bash
npm ci
npm run build
npm run start        # or: npx next start -p <port>
```
Vercel works with no extra config. Any Node 20+ host works with `next start`. `proxy.ts` needs a Node server, so a static export is not supported.

## Post-deploy checks
```bash
BASE_URL=https://<domain> node scripts/check-routes.mjs
```
Then submit `/sitemap.xml` in Google Search Console.
