import type { Key, Topic } from "./types";

/* Keyword matching without any external service. Questions are normalised (lower case, fillers removed, common
   synonyms and spellings folded together, simple plural / -ing / -ed endings trimmed), then scored against each
   topic's keys. Words of 5+ letters also match with one typo. */

const FILLER = new Set(["a", "an", "the", "is", "are", "was", "were", "be", "do", "does", "did", "can", "could", "would", "will", "should", "i", "me", "my", "we", "us", "our", "you", "your", "to", "of", "for", "in", "on", "at", "it", "its", "this", "that", "please", "pls", "tell", "give", "show", "want", "need", "like", "know", "there", "any", "have", "has", "get", "if", "and", "or", "so", "just", "kindly", "hi", "hello", "hey"]);

/** Phrases rewritten before splitting, so spellings meet one form. */
const PHRASES: [RegExp, string][] = [
  [/\bindia\s*mart\b/g, "indiamart"], [/\blinked\s*in\b/g, "linkedin"], [/\bgoogle\s*maps?\b|\bg\s*maps?\b|\bgmaps?\b/g, "googlemaps"],
  [/\be[\s-]?mail(s|ing)?\b/g, "email"], [/\bsign\s*up\b|\bsignup\b|\bregister\b/g, "signup"], [/\bhow\s+much\b/g, "price"],
  [/\bper\s+month\b|\bmonthly\b/g, "monthly"], [/\bper\s+year\b|\byearly\b|\bannually\b|\bannual\b/g, "yearly"], [/\bai\s*scor\w*|\blead\s*scor\w*/g, "scoring"],
  [/₹|\brs\.?\b|\brupees?\b|\binr\b/g, " price "], [/\bwhat'?s\b/g, "what"], [/\bhow'?s\b/g, "how"],
];

/** Single words folded into the word the topics use. */
const SYNONYMS: Record<string, string> = {
  cost: "price", costs: "price", pricing: "price", prices: "price", cheap: "price", cheaper: "price", expensive: "price", charge: "price", charges: "price", fee: "price", fees: "price", pay: "price", payment: "price", paying: "price", afford: "price", budget: "price", rate: "price", rates: "price",
  subscription: "plan", subscriptions: "plan", package: "plan", packages: "plan", tier: "plan", tiers: "plan", pricing_plan: "plan", membership: "plan",
  trial: "free", freebie: "free", gratis: "free",
  promo: "offer", promos: "offer", promotion: "offer", promotions: "offer", deal: "offer", deals: "offer", discount: "offer", discounts: "offer", coupon: "offer", coupons: "offer", sale: "offer", voucher: "offer", offers: "offer", festival: "offer", christmas: "offer", diwali: "offer", newyear: "offer",
  prospect: "lead", prospects: "lead", leads: "lead", customer: "lead", customers: "lead", contacts: "lead", contact_list: "lead",
  scrape: "find", scraping: "find", scraper: "find", search: "find", discover: "find", discovery: "find", extract: "find", collect: "find", generate: "find", generation: "find", source: "platform", sources: "platform", platforms: "platform", website: "platform", websites: "platform", channel: "platform", channels: "platform", directory: "platform", directories: "platform",
  csv: "export", download: "export", excel: "export", spreadsheet: "export", exporting: "export", xls: "export",
  helpdesk: "support", assistance: "support", assist: "support", helpline: "support", problem: "support", issue: "support", complaint: "support",
  telephone: "call", phone: "call", reach: "contact", talk: "contact", speak: "contact", message: "contact", enquiry: "contact", inquiry: "contact",
  appointment: "demo", walkthrough: "demo", presentation: "demo", meeting: "demo", schedule: "demo", booking: "demo", book: "demo",
  quit: "cancel", unsubscribe: "cancel", terminate: "cancel", stop: "cancel", refund: "cancel", refunds: "cancel", money: "price", invoice: "billing", bill: "billing", gst: "billing", tax: "billing",
  integrate: "api", integrating: "api", salesforce: "api", hubspot: "api", zoho: "api", integration: "api", integrations: "api", webhook: "api", webhooks: "api", developer: "api", sdk: "api", crm: "api", zapier: "api",
  team: "team", teammates: "team", users: "team", user: "team", seats: "team", admin: "team", roles: "team", role: "team", employees: "team", members: "team",
  secure: "privacy", security: "privacy", gdpr: "privacy", safe: "privacy", legal: "privacy", compliance: "privacy", terms: "privacy",
  award: "recognition", awards: "recognition", rating: "recognition", ratings: "recognition", reviews: "recognition", review: "recognition", certified: "recognition", certification: "recognition", rated: "recognition",
  thanks: "thank", thankyou: "thank", thx: "thank", ty: "thank", bye: "goodbye", goodbye: "goodbye", cya: "goodbye",
  verify: "check", verified: "check", verification: "check", validate: "check", validation: "check", accurate: "check", accuracy: "check", valid: "check",
  audit: "seo",
  compare: "compare", difference: "compare", versus: "compare", vs: "compare", recommend: "compare", suggest: "compare", choose: "compare", pick: "compare", best: "compare",
  country: "fair", countries: "fair", gdp: "fair", regional: "fair", region: "fair", guarantee: "fair",
  ads: "outreach", cold: "outreach", campaign: "outreach", campaigns: "outreach", follow: "outreach", followup: "outreach", message_template: "outreach", reply: "outreach", replies: "outreach", send: "outreach", sending: "outreach",
};

const stem = (w: string) => (w.length > 5 && w.endsWith("ing") ? w.slice(0, -3) : w.length > 4 && w.endsWith("ed") ? w.slice(0, -2) : w.length > 4 && w.endsWith("es") ? w.slice(0, -2) : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

const SYN_KEYS = Object.keys(SYNONYMS);
/** A typo of a known synonym (e.g. "pricng") is folded the same way. Plain endings (contact / contacts) are not typos. */
const fuzzySyn = (w: string): string | undefined => { if (w.length < 5) return undefined; const k = SYN_KEYS.find((x) => x.length >= 5 && !w.startsWith(x) && !x.startsWith(w) && near(w, x)); return k ? SYNONYMS[k] : undefined; };

export function tokens(q: string): string[] {
  let t = ` ${q.toLowerCase()} `;
  for (const [re, to] of PHRASES) t = t.replace(re, ` ${to} `);
  return t.replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w && !FILLER.has(w)).map((w) => SYNONYMS[w] ?? SYNONYMS[stem(w)] ?? fuzzySyn(w) ?? stem(w));
}

/** True when two words are equal, or differ by one typo (substitution, insertion, deletion, swap) and are long enough. */
function near(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    let d = 0, i = 0;
    for (; i < a.length; i++) if (a[i] !== b[i]) { d++; if (d > 2) return false; }
    if (d === 1) return true;
    if (d === 2) { const j = [...a].findIndex((c, k) => c !== b[k]); return a[j] === b[j + 1] && a[j + 1] === b[j] && a.slice(j + 2) === b.slice(j + 2); }
    return false;
  }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  let i = 0;
  while (i < s.length && s[i] === l[i]) i++;
  return s.slice(i) === l.slice(i + 1);
}

type Compiled = { words: string[]; weight: number };
const compiled = new WeakMap<Topic, Compiled[]>();
function keysOf(t: Topic): Compiled[] {
  let c = compiled.get(t);
  if (!c) {
    c = t.keys.map((k: Key) => {
      const [phrase, w] = Array.isArray(k) ? k : [k, 0];
      const words = tokens(phrase);
      // A phrase that folds into one repeated word ("admin users" -> team, team) is only a weak hint.
      const weak = words.length > 1 && new Set(words).size === 1;
      return { words: [...new Set(words)], weight: weak ? Math.min(w || 3, 1.5) : w || (words.length > 1 ? 3 : 2) };
    }).filter((k) => k.words.length);
    compiled.set(t, c);
  }
  return c;
}

/** Score of one topic for a tokenised question: every key whose words are all present adds its weight (typos count a bit less). */
export function score(topic: Topic, qt: string[]): number {
  let total = 0;
  for (const k of keysOf(topic)) {
    let sum = 0, ok = true;
    for (const w of k.words) {
      if (qt.includes(w)) sum += 1;
      else if (qt.some((x) => near(x, w))) sum += 0.8;
      else { ok = false; break; }
    }
    if (ok) total += k.weight * (sum / k.words.length);
  }
  return total;
}

/** Best topic plus the runner-ups worth suggesting. `best` is null when nothing is convincing. */
export function rank(topics: Topic[], question: string, min = 2) {
  const qt = tokens(question);
  const scored = topics.map((t, i) => ({ t, s: score(t, qt), i })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.i - b.i);
  const best = scored[0] && scored[0].s >= min ? scored[0].t : null;
  return { best, others: scored.filter((x) => x.t !== best).slice(0, 3).map((x) => x.t), empty: qt.length === 0 };
}
