# Technical Architecture

Next.js 16.4 (App Router, Turbopack, Cache Components and Partial Prefetching enabled by the scaffold), React 19.3, TypeScript, Tailwind CSS 4.

```
src/
  app/
    page.tsx              homepage
    [...slug]/page.tsx    renders the other 299 routes from the registry
    api/contact, api/newsletter   validated POST handlers forwarding to webhooks
    sitemap.ts, robots.ts, icon.svg, not-found.tsx, layout.tsx, globals.css
  proxy.ts                returns a real 404 for any path outside the registry
  components/             Header, Footer, Forms (client), ui (server)
  content/
    site.ts               verified facts
    pages.ts              the registry of 300 PageDefs; the build fails unless it holds 300 unique routes
    topics.ts, editorial.ts   editorial topic library
    verified.ts           verified records that replace pending slots
    faq.ts, nav.ts, types.ts
  lib/forward.ts          webhook forwarding and validation helpers
scripts/check-routes.mjs, scripts/page-inventory.mjs
```

- Server Components by default. Client components: `Header` (menu state) and `Forms`.
- `generateStaticParams` prerenders all 299 slug routes. `dynamicParams` is not allowed with Cache Components, so `proxy.ts` enforces the route whitelist.
- Adding content: put a record in `verified.ts` with a slot path. The page then shows the real content, becomes indexable and joins `sitemap.xml`.
- Forms never fake success. Without `CONTACT_WEBHOOK_URL` or `NEWSLETTER_WEBHOOK_URL` they return 503 and tell the visitor the form is not connected yet.
