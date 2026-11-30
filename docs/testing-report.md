# Testing Report (30 November 2026)

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | Pass |
| ESLint | `npx eslint src scripts` | Pass, 0 problems |
| Production build | `npm run build` | Pass. 308 static outputs (300 pages plus system routes) |
| Route crawl | `node scripts/check-routes.mjs` against `next start` | 300 of 300 routes return 200. Every internal link found resolves. Each page has an `<h1>`. Every inner page has a canonical. |
| 404 handling | `GET /nope` | 404 |
| Contact API validation | empty POST | 422 |
| Newsletter API, no webhook | valid email | 503 "not connected yet" (as designed) |
| sitemap.xml | | 300 URLs |
| Favicon | `/icon.svg` | 200 |
| Content depth | visible words in `<main>` per page | median 726 words; editorial articles have 9 sections (about 700–900 words); lowest are legal and form pages (imprint 104, contact 125, newsletter 133) |

## Not yet verified
- **Visual and responsive testing from 320 to 1920px in a real browser** has not been done in this session (no browser automation was available). Layouts use mobile-first Tailwind grids, `overflow-x: hidden` on body, and a 16px gutter (`px-4`). A manual pass in Chrome DevTools at 320, 375, 768, 1024, 1440 and 1920px is still needed.
- Lighthouse and Core Web Vitals have not been measured.
- Forms have not been tested end to end with a real webhook.
