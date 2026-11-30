// Content audit: visible word count inside <main> for every prerendered page in .next.
// Usage: node scripts/content-audit.mjs [minWords=300]
import fs from "node:fs";
import path from "node:path";

const root = ".next/server/app";
const min = Number(process.argv[2] || 300);
const out = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html") && !/_not-found|_global-error|index\.html$/.test(p.replaceAll(path.sep, "/")) ) {
      const h = fs.readFileSync(p, "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
      const m = h.match(/<main[\s\S]*?<\/main>/);
      const t = (m ? m[0] : h).replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ").trim();
      out.push({ words: t ? t.split(" ").length : 0, route: p.slice(root.length).replaceAll(path.sep, "/").replace(/\.html$/, "") || "/" });
    }
  }
})(root);
out.sort((a, b) => a.words - b.words);
const buckets = [0, 150, 300, 500, 800, Infinity];
console.log("pages:", out.length);
for (let i = 0; i < buckets.length - 1; i++) console.log(`${buckets[i]}-${buckets[i + 1]} words:`, out.filter((o) => o.words >= buckets[i] && o.words < buckets[i + 1]).length);
const thin = out.filter((o) => o.words < min);
console.log(`\nbelow ${min} words: ${thin.length}`);
for (const o of thin) console.log(String(o.words).padStart(5), o.route);
