// Server-side menu builder: turns nav.ts + every page in pages.ts into compact header/footer data
// (passed as props so the full page catalogue never ships to the client).
import { nav } from "./nav";
import { pages, categories } from "./pages";
import type { CategoryKey } from "./types";

export type MenuLink = { label: string; href: string; count?: number; pages?: { label: string; href: string }[] };
export type MenuGroup = { label: string; href: string; children: MenuLink[]; featured: MenuLink[]; total: number };
export type DirSection = { label: string; href?: string; pages: { label: string; href: string }[] };
export type SiteMenu = { groups: MenuGroup[]; more: MenuLink[]; legal: MenuLink[]; directory: DirSection[] };

// Every page, grouped by category: feeds the search palette and the site-map directory.
function buildDirectory(): DirSection[] {
  const out: DirSection[] = [
    {
      label: "Product",
      pages: [
        { label: "Lead27 Home", href: "/" },
        { label: "Features", href: "/product/features" },
        { label: "Workflow", href: "/product/workflow" },
        { label: "Pricing", href: "/product/pricing" },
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

// Important top-level pages that are not in nav.ts, placed into the closest group.
const EXTRA: Record<string, MenuLink[]> = {
  Conference: [
    { label: "Why Attend", href: "/why-attend" },
    { label: "Who Should Attend", href: "/who-should-attend" },
    { label: "Zurich", href: "/zurich" },
  ],
  Insights: [
    { label: "Press & Media", href: "/press-and-media" },
    { label: "Stay Informed", href: "/stay-informed" },
  ],
};

const exists = (href: string) => pages.some((p) => p.path === href);
const subpages = (href: string) => (href === "/" ? [] : pages.filter((p) => p.path.startsWith(href + "/")));

export function buildSiteMenu(): SiteMenu {
  const groups: MenuGroup[] = nav
    .filter((g) => g.children)
    .map((g) => {
      const seen = new Set<string>();
      const children: MenuLink[] = [...g.children!, ...(EXTRA[g.label] ?? [])]
        .filter((c) => exists(c.href) && !seen.has(c.href) && seen.add(c.href))
        .map((c) => {
          const subs = subpages(c.href);
          return subs.length ? { ...c, count: subs.length, pages: subs.slice(0, 6).map((p) => ({ label: p.title, href: p.path })) } : c;
        });
      // A few sub-pages from each section, round-robin so every section is represented.
      const pools = children.map((c) => subpages(c.href));
      const featured: MenuLink[] = [];
      for (let i = 0; featured.length < 6 && pools.some((p) => p.length > i); i++)
        for (const p of pools) if (p[i] && featured.length < 6) featured.push({ label: p[i].title, href: p[i].path });
      const total = children.length + pools.reduce((s, p) => s + p.length, 0);
      return { label: g.label, href: g.href, children, featured, total };
    });

  const more: MenuLink[] = [
    { label: "Why Attend", href: "/why-attend" },
    { label: "Who Should Attend", href: "/who-should-attend" },
    { label: "Zurich", href: "/zurich" },
    { label: "Press & Media", href: "/press-and-media" },
    { label: "Stay Informed", href: "/stay-informed" },
    { label: "Site Map", href: "/site-map" },
  ].filter((l) => exists(l.href));

  const legal: MenuLink[] = [
    { label: "Frequently Asked Questions", href: "/frequently-asked-questions" },
    { label: "Contact", href: "/contact" },
    { label: "Imprint", href: "/imprint" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms Of Use", href: "/terms-of-use" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Site Map", href: "/site-map" },
  ].filter((l) => exists(l.href));

  return { groups, more, legal, directory: buildDirectory() };
}
