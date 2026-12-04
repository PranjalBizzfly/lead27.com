# Decisions — add-help-and-products 1.0.3 (lead27.com)

- **Website only.** The repo has API routes (src/app/api/*) but they only forward form posts to webhooks; no database, no accounts, no super admin. The guide counts this as a website, so step 3W (one script tag) applies and HP-02…HP-06 are `na`.
- **Key not known.** The tag reads `MASTER_DASHBOARD.key` from src/content/master-dashboard.ts, left empty until a key is issued (website: the key lives in the page by design; locked to the site's addresses in Master Dashboard). Dashboard URL set to https://themasterdashboard.com.
- **setMode via one observer.** Two theme toggles exist (InnerHeader, Landing). Both switch html[data-theme]; src/components/md/MdThemeSync.tsx watches that attribute, so every change reaches Help without editing each toggle.
- **Our Other Products.** No signed-in area exists; the only navigation is the public header, so the item is in the header Company menu and the page sits in the root layout (served at /company/our-other-products, following the site's header-based addresses).
- **Extra legal pages** use a static `/legal?page=<slug>` route: a dynamic `/legal/[slug]` cannot prerender under cacheComponents because the root header reads usePathname outside Suspense.
- **Help button offset_y 88** in .md-design.json: the bottom-right corner already holds the scroll-to-top button and the /lead27 sticky CTA.
- **Footer look kept.** The user's saved preference locks the main footer design; only where its text and links come from changed (same components and classes), which is what the guide asks. With Site content off, the footer is identical to before.
- **Built-in socials** link to the networks' home pages (no real profile URLs), so .md-site.json records them as "" (logo, no link).
