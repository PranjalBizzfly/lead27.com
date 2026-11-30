// Lists sections whose child-page URLs do not start with the section's own name.
import { pages, categories, slugify } from "../src/content/pages";

for (const [key, c] of Object.entries(categories)) {
  const want = "/" + slugify(c.label);
  const list = pages.filter((p) => p.category === key && p.path !== "/");
  const bad = list.filter((p) => p.path !== want && !p.path.startsWith(want + "/"));
  if (!bad.length) continue;
  const prefixes = [...new Set(bad.map((p) => "/" + p.path.split("/")[1]))];
  console.log(`${c.label} | want ${want} | ${bad.length}/${list.length} off | ${prefixes.join(" ")}`);
}
