// Server-side menu builder: turns nav.ts + every page in pages.ts into compact header/footer data
// (passed as props so the full page catalogue never ships to the client).
//
// One source of truth for site sections: the header bar groups (Product, Conference, Themes, Program,
// Community, Insights, Company). The footer, the search palette and the site-map directory all use the
// same groups (via `directory`), and every page belongs to exactly one of them.
import { nav } from "./nav";
import { ABOUT_HREFS } from "./about-menu";
import { pages, categories } from "./pages";
import type { CategoryKey } from "./types";

export type MenuLink = { label: string; href: string; count?: number; pages?: { label: string; href: string }[] };
export type MenuGroup = { label: string; href: string; children: MenuLink[]; featured: MenuLink[]; total: number };
export type DirSection = { label: string; href?: string; pages: { label: string; href: string }[] };
/** `directory`: per-category list used by the footer and site map (unchanged). `sectionPages`: every page under its one header group (search + active highlight). */
export type SiteMenu = { groups: MenuGroup[]; sections: MenuGroup[]; more: MenuLink[]; legal: MenuLink[]; directory: DirSection[]; sectionPages: DirSection[] };

/** Corporate nav groups that share one "Company" entry in the header bar. */
export const CORPORATE_GROUPS = ["Company", "Solutions", "Business", "Support", "Platform", "Deals"];

/** Product pages (rendered by app/product/[slug]); labels equal their page titles. */
export const PRODUCT_LINKS: MenuLink[] = [
  { label: "Features", href: "/product/features" },
  { label: "Workflow", href: "/product/workflow" },
  { label: "Pricing", href: "/product/pricing" },
  { label: "FAQ", href: "/product/faq" },
  { label: "Contact", href: "/product/contact" },
];

// Important top-level pages that are not in nav.ts, placed into the closest group.
const EXTRA: Record<string, MenuLink[]> = {
  Conference: [
    { label: "The Conference", href: "/the-conference" },
    { label: "Why Attend", href: "/why-attend" },
    { label: "Who Should Attend", href: "/who-should-attend" },
    { label: "Zurich", href: "/zurich" },
  ],
  Insights: [
    { label: "Press & Media", href: "/press-and-media" },
    { label: "Stay Informed", href: "/stay-informed" },
  ],
};

/** Standalone app routes outside the pages registry (own app/ folder), listed in the Company group. Labels equal page titles. */
export const STANDALONE_LINKS: MenuLink[] = [{ label: "Recognition", href: "/recognition" }, { label: "Our Other Products", href: "/our-other-products" }];
const standalone = new Map(STANDALONE_LINKS.map((l) => [l.href, l.label]));

const byPath = new Map(pages.map((p) => [p.path, p]));
const exists = (href: string) => byPath.has(href) || standalone.has(href);
const title = (href: string) => byPath.get(href)?.title ?? standalone.get(href) ?? href;
const subpages = (href: string) => (href === "/" ? [] : pages.filter((p) => p.path.startsWith(href + "/")));

/** Menu labels always equal the linked page's title. */
const titled = (l: MenuLink): MenuLink => ({ ...l, label: title(l.href) });

function buildGroups(): MenuGroup[] {
  // A page is listed under one group only (first group in nav order wins).
  const taken = new Set<string>();
  return nav
    .filter((g) => g.children)
    .map((g) => {
      const children: MenuLink[] = [...g.children!, ...(EXTRA[g.label] ?? [])]
        .filter((c) => exists(c.href) && !taken.has(c.href) && taken.add(c.href))
        .map((c) => {
          const subs = subpages(c.href);
          const link = titled(c);
          return subs.length ? { ...link, count: subs.length, pages: subs.slice(0, 6).map((p) => ({ label: p.title, href: p.path })) } : link;
        });
      const pools = children.map((c) => subpages(c.href));
      const featured: MenuLink[] = [];
      for (let i = 0; featured.length < 6 && pools.some((p) => p.length > i); i++)
        for (const p of pools) if (p[i] && featured.length < 6) featured.push({ label: p[i].title, href: p[i].path });
      const total = children.length + pools.reduce((s, p) => s + p.length, 0);
      return { label: g.label, href: g.href, children, featured, total };
    })
    .filter((g) => g.children.length);
}

const legalLinks = (): MenuLink[] =>
  ["/frequently-asked-questions", "/contact", "/imprint", "/privacy-policy", "/terms-of-use", "/accessibility", "/site-map"].filter(exists).map((href) => ({ label: title(href), href }));

/** Header bar groups: content groups, with the corporate ones merged into a single "Company" group. */
function buildSections(groups: MenuGroup[]): MenuGroup[] {
  const corp = groups.filter((g) => CORPORATE_GROUPS.includes(g.label));
  const rest = groups.filter((g) => !CORPORATE_GROUPS.includes(g.label));
  if (!corp.length) return rest;
  const inCorp = new Set(corp.flatMap((g) => g.children.map((c) => c.href)));
  // Pages already inside a content dropdown (e.g. Conference → About) are not repeated under Company:
  // each page has one place in the header, matching its address.
  const owned = rest.flatMap((g) => g.children.map((c) => c.href));
  // /about has its own top-level header link, so it is not repeated in any dropdown either.
  const elsewhere = (href: string) => ABOUT_HREFS.has(href) || href === "/about" || owned.some((h) => href === h || href.startsWith(h + "/"));
  const columns = corp.flatMap((g) => {
    const own = g.children.filter((c) => !elsewhere(c.href));
    if (!own.length) return [];
    // Group headings link to the hub of each corporate group (headings are exempt from title matching).
    return [{ label: g.label, href: elsewhere(g.href) ? own[0].href : g.href, pages: own.slice(0, 7), count: own.length }];
  });
  const company: MenuGroup = {
    label: "Company",
    href: columns[0]?.href ?? corp[0].href,
    // "Our Other Products" (Master Dashboard products page) is a direct link in the Company menu.
    children: [...columns, ...legalLinks().filter((l) => !inCorp.has(l.href) && !elsewhere(l.href)), { label: "Our Other Products", href: "/our-other-products" }],
    featured: [],
    total: corp.reduce((s, g) => s + g.total, 0),
  };
  return [...rest, company];
}

// Fallback section for categories whose hub is not linked from the header.
const CATEGORY_FALLBACK: Partial<Record<CategoryKey, string>> = { main: "Conference", legal: "Company", board: "Community" };

function buildDirectory(groups: MenuGroup[], sections: MenuGroup[]): DirSection[] {
  const sectionOf = new Map<string, string>(); // group label -> section label
  for (const g of groups) sectionOf.set(g.label, CORPORATE_GROUPS.includes(g.label) ? "Company" : g.label);
  const groupOfHref = new Map<string, string>();
  for (const g of groups) for (const c of g.children) groupOfHref.set(c.href, sectionOf.get(g.label)!);
  for (const l of legalLinks()) if (!groupOfHref.has(l.href)) groupOfHref.set(l.href, "Company");
  const prefixes = [...groupOfHref.keys()].sort((a, b) => b.length - a.length);

  // A page shown inside a content dropdown (e.g. Conference → About → Our Story) belongs to that
  // section, even if the Company menu links it too.
  const dropdown = groups
    .filter((g) => !CORPORATE_GROUPS.includes(g.label))
    .flatMap((g) => g.children.map((c) => ({ href: c.href, section: g.label })))
    .sort((a, b) => b.href.length - a.href.length);
  const inDropdown = (path: string) => dropdown.find((d) => path === d.href || path.startsWith(d.href + "/"))?.section;

  const assign = (path: string, category: CategoryKey) =>
    inDropdown(path) ??
    groupOfHref.get(path) ??
    groupOfHref.get(prefixes.find((h) => h !== "/" && path.startsWith(h + "/")) ?? "") ??
    groupOfHref.get(categories[category].hub) ??
    CATEGORY_FALLBACK[category] ??
    "Company";

  const buckets = new Map<string, { label: string; href: string }[]>(sections.map((s) => [s.label, []]));
  // Header children first (in menu order), then every other page of the section.
  for (const s of sections) for (const c of s.children) if (byPath.has(c.href) && assign(c.href, byPath.get(c.href)!.category) === s.label) buckets.get(s.label)!.push({ label: title(c.href), href: c.href });
  for (const p of pages) {
    if (p.path === "/") continue;
    const list = buckets.get(assign(p.path, p.category))!;
    if (!list.some((x) => x.href === p.path)) list.push({ label: p.title, href: p.path });
  }
  // Standalone routes: searchable, and they highlight the Company group.
  const companyList = buckets.get("Company");
  if (companyList) for (const l of STANDALONE_LINKS) if (!companyList.some((x) => x.href === l.href)) companyList.push({ label: l.label, href: l.href });
  return [
    { label: "Lead27", href: "/product/features", pages: [{ label: "Home", href: "/" }, ...PRODUCT_LINKS] },
    ...sections.map((s) => ({ label: s.label, href: s.href, pages: buckets.get(s.label)! })),
  ];
}

// Category directory, kept exactly as before: it feeds the footer and the site-map page, which must not change.
function buildCategoryDirectory(): DirSection[] {
  const out: DirSection[] = [
    {
      label: "Lead27",
      pages: [
        { label: "Lead27 Home", href: "/" },
        { label: "Explore Lead27", href: "/lead27" },
        { label: "Features", href: "/product/features" },
        { label: "Workflow", href: "/product/workflow" },
        { label: "Pricing", href: "/product/pricing" },
        { label: "Fair Pricing", href: "/pricing/fair-price-guarantee" },
        { label: "FAQs", href: "/product/faq" },
        { label: "Contact", href: "/product/contact" },
      ],
    },
  ];
  for (const [key, c] of Object.entries(categories) as [CategoryKey, (typeof categories)[CategoryKey]][]) {
    const list = pages.filter((p) => p.category === key && p.path !== "/").map((p) => ({ label: p.title, href: p.path }));
    if (list.length) out.push({ label: c.label, href: c.hub, pages: list });
  }
  return out;
}

export function buildSiteMenu(): SiteMenu {
  const groups = buildGroups();
  const sections = buildSections(groups);
  const more: MenuLink[] = ["/why-attend", "/who-should-attend", "/zurich", "/press-and-media", "/stay-informed", "/site-map"].filter(exists).map((href) => ({ label: title(href), href }));
  return { groups, sections, more, legal: legalLinks(), directory: buildCategoryDirectory(), sectionPages: buildDirectory(groups, sections) };
}
