// Generates docs/page-inventory.md from the running site's /site-map page.
// Usage: BASE_URL=http://localhost:3127 node scripts/page-inventory.mjs
import { writeFileSync } from "node:fs";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const html = await fetch(BASE + "/site-map").then((r) => r.text());
const main = html.slice(html.indexOf('id="main"'));
const sections = [...main.matchAll(/<section><h2[^>]*>([^<]+)<\/h2><ul[^>]*>(.*?)<\/ul><\/section>/gs)];
let total = 0;
let out = "# Page Inventory\n\nGenerated from the live `/site-map` page by `scripts/page-inventory.mjs`. Status: **official** = verified brief facts, **editorial** = labelled theme content, **pending** = reserved slot awaiting verified content (`noindex`, excluded from sitemap.xml).\n";
for (const [, label, list] of sections) {
  const links = [...list.matchAll(/href="([^"]+)"[^>]*>([^<]+)</g)];
  total += links.length;
  out += `\n## ${label.replace(/&amp;/g, "&")} (${links.length})\n\n| # | Route | Title |\n|---|---|---|\n`;
  links.forEach(([, href, t], i) => (out += `| ${i + 1} | \`${href}\` | ${t.replace(/&amp;/g, "&").replace(/&#x27;/g, "'")} |\n`));
}
out = out.replace("# Page Inventory\n", `# Page Inventory\n\n**Total routes: ${total}**\n`);
writeFileSync(new URL("../docs/page-inventory.md", import.meta.url), out);
console.log("routes:", total, "sections:", sections.length);
