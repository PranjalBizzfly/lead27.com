// Crawls the running site (default http://localhost:3000), checks every sitemap/page route,
// every internal link found on those pages, a 404, and form API validation.
// Usage: npm run start (separately), then: node scripts/check-routes.mjs
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const fails = [];

const home = await fetch(BASE + "/site-map").then((r) => r.text());
const linkRe = /href="(\/[^"#?]*)"/g;
const toCheck = new Set(["/"]);
for (const m of home.matchAll(linkRe)) toCheck.add(m[1]);

const seen = new Map();
const queue = [...toCheck];
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path) || path.startsWith("/_next") || path.startsWith("/api")) continue;
  const res = await fetch(BASE + path);
  seen.set(path, res.status);
  if (res.status !== 200) { fails.push(`${res.status} ${path}`); continue; }
  const html = await res.text();
  if (!/<h1[\s>]/.test(html)) fails.push(`no h1 ${path}`);
  if (!/<link rel="canonical"/.test(html) && path !== "/") fails.push(`no canonical ${path}`);
  for (const m of html.matchAll(linkRe)) if (!seen.has(m[1])) queue.push(m[1]);
}

const nf = await fetch(BASE + "/does-not-exist-xyz");
if (nf.status !== 404) fails.push(`404 check returned ${nf.status}`);

const bad = await fetch(BASE + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
if (bad.status !== 422) fails.push(`contact validation returned ${bad.status}`);
const nl = await fetch(BASE + "/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "test@example.com" }) });
console.log(`newsletter with valid email -> ${nl.status} (503 expected when NEWSLETTER_WEBHOOK_URL is unset)`);

const sm = await fetch(BASE + "/sitemap.xml").then((r) => r.text());
console.log(`sitemap URLs: ${(sm.match(/<loc>/g) ?? []).length}`);
console.log(`crawled routes: ${seen.size}, OK: ${[...seen.values()].filter((s) => s === 200).length}`);
console.log(fails.length ? `FAILURES (${fails.length}):\n` + fails.join("\n") : "All checks passed.");
process.exit(fails.length ? 1 : 0);
