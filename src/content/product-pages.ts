// Product sub-pages (/product/[slug]) — shared by the server route (params + metadata) and the client pages.
export type ProductSlug = "features" | "workflow" | "pricing" | "faq" | "contact";

export const PRODUCT_PAGES: Record<ProductSlug, { title: string; description: string }> = {
  features: { title: "Features", description: "Discover, enrich and reach prospects from Google Maps, LinkedIn and IndiaMART in one Lead27 workspace." },
  workflow: { title: "Workflow", description: "How Lead27 works: define your search, build the bigger picture, and take the next step with organised, export-ready leads." },
  pricing: { title: "Pricing", description: "Simple, honest Lead27 pricing: Free, Growth and Scale plans. No hidden fees; cancel before renewal." },
  faq: { title: "FAQ", description: "Answers about Lead27 data sources, AI lead scoring, SEO reports, plans, exports and team access." },
  contact: { title: "Contact", description: "Tell the Lead27 team what you sell, where you prospect and how many leads you need each month." },
};
