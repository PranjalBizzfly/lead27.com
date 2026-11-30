import { buildSiteMenu } from "./src/content/menu";
import { pages, categories } from "./src/content/pages";
const m = buildSiteMenu();
const byPath = new Map(pages.map((p) => [p.path, p]));
const prod = new Set(["/product/features", "/product/workflow", "/product/pricing", "/product/faq", "/product/contact", "/site-map", "/"]);
const bad: string[] = [];
const chk = (where: string, l: { label: string; href: string }, labelMustMatch = true) => {
  const p = byPath.get(l.href);
  if (!p && !prod.has(l.href)) bad.push(`MISSING ${where}: ${l.label} -> ${l.href}`);
  else if (p && labelMustMatch && p.title !== l.label) bad.push(`LABEL ${where}: "${l.label}" vs title "${p.title}" (${l.href})`);
};
for (const g of m.groups) {
  for (const c of g.children) {
    chk("group:" + g.label, c);
    c.pages?.forEach((x) => chk("sub:" + c.label, x));
  }
  g.featured.forEach((x) => chk("feat:" + g.label, x));
}
m.more.forEach((x) => chk("more", x));
m.legal.forEach((x) => chk("legal", x));
m.directory.forEach((d) => d.pages.forEach((x) => chk("dir:" + d.label, x)));
console.log(bad.join("\n"));
console.log("pages", pages.length, "groups", m.groups.map((g) => `${g.label}(${g.children.length})`).join(", "));
console.log("dir", m.directory.map((d) => `${d.label}:${d.pages.length}`).join(", "));
const inHeader = new Set<string>();
for (const g of m.groups)
  for (const c of g.children) {
    inHeader.add(c.href);
    pages.filter((p) => p.path.startsWith(c.href + "/")).forEach((p) => inHeader.add(p.path));
  }
const cats: Record<string, number> = {};
pages.filter((p) => !inHeader.has(p.path)).forEach((p) => (cats[p.category] = (cats[p.category] ?? 0) + 1));
console.log("not under header groups by category", JSON.stringify(cats));
for (const [k, c] of Object.entries(categories)) {
  const gs = m.groups.filter((g) => g.children.some((x) => x.href === c.hub)).map((g) => g.label);
  console.log(k, c.hub, "->", gs.join("|") || "NONE");
}
