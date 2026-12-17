/* Integrations directory data: the only place its content lives.
   Every entry is something the Lead27 site already describes (evidence in `source`). The site states that no
   third-party destination integrations (CRM, messaging, etc.) are confirmed, so none are listed. */

export type IntegrationKind = "Data source" | "Run mode" | "Built in" | "API" | "Export";
export const KINDS: IntegrationKind[] = ["Data source", "Run mode", "Built in", "API", "Export"];

export interface CategoryDef { id: string; name: string; blurb: string; icon: string }

export const CATEGORIES: CategoryDef[] = [
  { id: "lead-sources", name: "Lead Sources", blurb: "Where Lead27 collects businesses and contacts from.", icon: "pin" },
  { id: "run-modes", name: "Run Modes", blurb: "Where a search runs.", icon: "server" },
  { id: "enrichment", name: "Enrichment & Checks", blurb: "What is added to and checked on every lead.", icon: "spark" },
  { id: "outreach-export", name: "Outreach & Export", blurb: "Taking leads further.", icon: "mail" },
  { id: "developer", name: "Developer API", blurb: "Connect Lead27 to your own tools.", icon: "key" },
];

interface Meta { category: string; kind: IntegrationKind; keywords: string; popular?: number }

interface Entry {
  slug: string; name: string; href: string; summary: string; audience: string;
  /** Where on the site this is documented (kept for the owner; not shown). */
  source: string;
  meta: Meta;
}

const ENTRIES: Entry[] = [
  { slug: "google-maps", name: "Google Maps", href: "/product/features", audience: "Teams prospecting local businesses",
    summary: "Local businesses with address, phone and website, found by industry and location.",
    source: "Lead27Page.tsx HUB + TABS; /product/features", meta: { category: "lead-sources", kind: "Data source", keywords: "maps local business address phone listings places", popular: 1 } },
  { slug: "linkedin", name: "LinkedIn", href: "/product/features", audience: "B2B outreach teams",
    summary: "Companies and decision-makers for B2B outreach alongside your local results. Multi-source access is part of the Scale plan.",
    source: "Lead27Page.tsx HUB + FAQ", meta: { category: "lead-sources", kind: "Data source", keywords: "b2b companies decision makers people professional scale", popular: 2 } },
  { slug: "indiamart", name: "IndiaMART", href: "/product/features", audience: "Suppliers, traders and manufacturers",
    summary: "Manufacturers, traders and industrial suppliers listed on IndiaMART. Multi-source access is part of the Scale plan.",
    source: "Lead27Page.tsx HUB + FAQ", meta: { category: "lead-sources", kind: "Data source", keywords: "india supplier manufacturer trader industrial b2b marketplace scale", popular: 3 } },
  { slug: "worker-pc", name: "Worker PC", href: "/lead27#integrations", audience: "Teams running larger searches",
    summary: "Queue searches for your worker machines so nothing needs to stay open in your browser.",
    source: "Lead27Page.tsx HUB + TABS", meta: { category: "run-modes", kind: "Run mode", keywords: "queue background worker machine desktop searches", popular: 4 } },
  { slug: "browser-extension", name: "LeadGen Browser Extension", href: "/lead27#integrations", audience: "Anyone running a quick search",
    summary: "Run a quick search directly in your browser once the LeadGen extension is installed and enabled.",
    source: "Lead27Page.tsx HUB + FAQ", meta: { category: "run-modes", kind: "Run mode", keywords: "chrome extension plugin browser quick search" } },
  { slug: "contact-checks", name: "Email & Phone Checks", href: "/product/features", audience: "Teams that want cleaner contact data",
    summary: "Email syntax and domain MX checks and phone format checks run on every record, with the result shown beside it.",
    source: "Lead27Page.tsx STAGES + FAQ", meta: { category: "enrichment", kind: "Built in", keywords: "email verification mx syntax phone validation format quality" } },
  { slug: "website-enrichment", name: "Website, Review & Social Enrichment", href: "/product/features", audience: "Agencies and sales teams",
    summary: "Websites, reviews and social profiles join the contact details on each lead. Website enrichment is on the Free plan; SEO and website-build reports are on Growth.",
    source: "Lead27Page.tsx TABS (seo) + Landing.tsx FEATURES", meta: { category: "enrichment", kind: "Built in", keywords: "website seo reviews social profiles reports free growth" } },
  { slug: "outreach-drafts", name: "Outreach & Email Drafts", href: "/lead27#showcase", audience: "Sales teams contacting leads",
    summary: "Prepare personalised drafts, follow-ups and email threads for the leads you choose. Included from the Growth plan.",
    source: "Lead27Page.tsx TABS (outreach)", meta: { category: "outreach-export", kind: "Built in", keywords: "email drafts follow up threads inbox sequence growth" } },
  { slug: "csv-export", name: "CSV Export", href: "/product/features", audience: "Teams moving leads into a CRM or spreadsheet",
    summary: "Take your lead list from My Leads into any CRM or spreadsheet as a CSV file. Available on the Free plan.",
    source: "Lead27Page.tsx TABS (csv) + FAQ", meta: { category: "outreach-export", kind: "Export", keywords: "csv excel spreadsheet download crm export file", popular: 6 } },
  { slug: "org-api-keys", name: "Organisation API Keys", href: "/platform-ecosystem/api", audience: "Developers and technical teams",
    summary: "Connect Lead27 to your own tools with API keys that belong to your organisation. Available on the Growth plan and above.",
    source: "Lead27Page.tsx TABS (api) + HUB; /platform-ecosystem/api", meta: { category: "developer", kind: "API", keywords: "api key token developer connect programmatic growth", popular: 5 } },
];

export interface DirectoryItem {
  slug: string; href: string; name: string; summary: string; audience: string;
  category: string; kind: IntegrationKind; keywords: string; popular: number | null;
}

export const DIRECTORY: DirectoryItem[] = ENTRIES.map((e) => ({
  slug: e.slug, href: e.href, name: e.name, summary: e.summary, audience: e.audience,
  category: e.meta.category, kind: e.meta.kind, keywords: e.meta.keywords, popular: e.meta.popular ?? null,
}));

export const POPULAR = DIRECTORY.filter((d) => d.popular !== null).sort((a, b) => a.popular! - b.popular!);
export const categoryName = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? id;
export const categoryCount = (id: string) => DIRECTORY.filter((d) => d.category === id).length;
export const letterOf = (name: string) => { const c = name.trim()[0]?.toUpperCase() ?? ""; return /[A-Z]/.test(c) ? c : "0-9"; };
export const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
export const hasLetter = (l: string) => DIRECTORY.some((d) => letterOf(d.name) === l);
