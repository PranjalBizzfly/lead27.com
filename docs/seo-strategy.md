# SEO Strategy

- **Metadata:** unique title (template `%s | LEAD27`), description, canonical (`alternates.canonical`) and Open Graph on every route. `metadataBase` comes from `NEXT_PUBLIC_SITE_URL` (default `https://lead27.com`, but see the deployment guide on the domain).
- **Indexing:** all 300 pages are indexable. Any future pending slot is automatically set to `noindex` and left out of the sitemap.
- **Structured data:** Organization (layout), Event for the 2026 edition (homepage), BreadcrumbList (all inner pages), Article (editorial pages), FAQPage (`/faq`).
- **Semantics:** one `<h1>` per page (checked by `scripts/check-routes.mjs`), then h2 sections, landmarks, breadcrumbs and a skip link.
- **Internal linking:** every article links to the next two in its series plus its hub. Hubs list their children. The homepage links to every section. The footer and `/site-map` link to everything.
- **URLs:** lowercase, hyphenated and grouped by section (for example `/human-vs-machine/ai-governance-for-boards`).
- **robots.txt:** allows everything except `/api/` and points to the sitemap.
- **Open item:** add OG images once official photography is available.
