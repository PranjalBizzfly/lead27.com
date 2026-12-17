/* Page FAQs, one set per public page.
 *
 * Nothing here is invented. Page FAQs for the content pages are built from each page's OWN text (its intro, section
 * headings and first paragraphs, related pages), so every answer is existing site content. Curated sets for the
 * product / pricing / platform routes reuse answers already published on the Lead27 FAQ, home and pricing pages.
 * Fair Price discount rates are placeholders that are not approved, so no rate is stated anywhere.
 */
import type { CategoryKey, PageDef } from "./types";
import { pageByPath, pages, categories } from "./pages";

export type PageFaq = { q: string; a: string };

const CONFERENCE = new Set<CategoryKey>(["main", "themes", "performance", "transformation", "human-machine", "speakers", "sessions", "workshops", "community", "partners", "board", "gallery", "insights", "resources", "editorial"]);

const clip = (s: string, n = 420) => {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  return end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
};
const QWORD = /^(how|what|why|when|where|who|which|can|could|is|are|do|does|should|will)\b/i;
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function sectionQ(h: string): string {
  const t = h.trim().replace(/[.:?!]+$/, "");
  if (QWORD.test(t)) return t + "?";
  return `What should I know about ${lower(t)}?`;
}

/** Generic, page-derived FAQs for any PageDef. */
function fromPage(p: PageDef): PageFaq[] {
  const out: PageFaq[] = [];
  const conf = CONFERENCE.has(p.category);
  const sibs = pages.filter((x) => x.path.startsWith(p.path + "/") && x.path !== p.path);

  out.push({ q: `What is ${p.title} about?`, a: clip(p.intro || p.description) });

  if (p.kind === "hub" && sibs.length) {
    const names = sibs.slice(0, 6).map((x) => x.title).join(", ");
    out.push({ q: `What can I find in ${p.title}?`, a: `This section has ${sibs.length} pages, including ${names}${sibs.length > 6 ? " and more" : ""}. They are listed further up this page.` });
  }

  const seen = new Set<string>();
  for (const s of p.sections) {
    if (out.length >= (p.kind === "hub" ? 4 : 5)) break;
    const first = s.body.find((b) => b && b.trim().length > 40) ?? s.bullets?.slice(0, 4).join("; ");
    if (!first) continue;
    const key = s.heading.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ q: sectionQ(s.heading), a: clip(first) });
  }

  const rel = p.related.map((r) => pageByPath.get(r)).filter((x): x is PageDef => !!x && x.path !== p.path).slice(0, 4);
  if (rel.length) out.push({ q: "Where can I read more on this topic?", a: `Related pages on this site: ${rel.map((r) => r.title).join(", ")}. They are linked just above.` });

  if (conf) {
    out.push({ q: "What is the difference between official and editorial content?", a: "Official content covers confirmed event information. Editorial content explores the conference themes and is clearly labelled as such." });
    out.push({ q: "How do I contact the LEAD27 team?", a: "Use the contact form and choose the topic that fits your question, for example Partnership or Press. The team will reply with current information." });
  } else {
    out.push({ q: "Who do I talk to about this?", a: "Talk to the Lead27 team about plans, a demo or anything on this page. Use the Contact page and your message will reach them." });
  }
  return out.slice(0, 7);
}

const DATA_SOURCES = { q: "What data sources does Lead27 support?", a: "Lead27 discovers and enriches business leads from Google Maps, LinkedIn, and IndiaMART, providing available contact details, company information, and business insights." };
const CHECKS = { q: "How are emails and phone numbers checked?", a: "Email checks cover syntax and domain MX records; phone checks cover number format. Lead27 shows these checks on each record so your team knows what has been verified." };
const SCORING = { q: "How does AI Lead Scoring work?", a: "AI Lead Scoring ranks every lead by data quality, business potential, website health, and buying intent, so your team focuses on the prospects most likely to convert." };
const SEO = { q: "Does Lead27 generate SEO reports?", a: "Yes. Lead27 automatically audits each business website and generates an actionable SEO report, surfacing issues and digital growth opportunities you can pitch." };
const OUTREACH = { q: "Can Lead27 help with outreach?", a: "Yes. Prepare personalized emails and follow-ups in a shared workspace, with drafts and email threads kept next to each lead." };
const EXPORT = { q: "Can I manage and export my leads?", a: "Yes. Organise prospects in My Leads and export them to CSV, with role-based access across your team." };
const FREE = { q: "Is there a free plan?", a: "Yes. The Free plan includes 3 scrape queries, website enrichment, the lead dashboard with CSV export, and 1 admin user." };
const CANCEL = { q: "What happens if I cancel?", a: "No hidden fees. Cancel before renewal and your plan runs to the end of the period you paid for." };
const API = { q: "Do you offer API access?", a: "Per-org API keys are included from the Growth plan, and API access is part of guided onboarding for teams that need it." };
const WHERE = { q: "Where do searches run?", a: "Searches can be queued for your worker machines so nothing needs to stay open in your browser, or run in the browser with the LeadGen extension installed and enabled." };
const ENRICH = { q: "What does enrichment add to a lead?", a: "Enrichment brings contact details and business context into one view: websites, reviews and social profiles alongside the business record." };
const COST = { q: "What do the plans cost?", a: "Free is ₹0 and includes 3 scrape queries, website enrichment, the lead dashboard with CSV export and 1 admin user. Growth is ₹2,999 per month and Scale is ₹9,999 per month." };
const START = { q: "How do I get started?", a: "Create a free workspace; no credit card is required. Run a search, review the leads in My Leads and export your first list." };
const GROWTH = { q: "Which plan includes AI scoring and outreach?", a: "AI lead scoring and outreach are included from the Growth plan. Multi-source access to LinkedIn and IndiaMART is part of the Scale plan." };
const TALK = { q: "How do I reach the Lead27 team?", a: "Use the Contact page to send a message about plans, a demo or anything else. Your message goes to the Lead27 team." };

/** Curated sets for routes that are not plain content pages. Keys are internal paths. */
const curated: Record<string, PageFaq[]> = {
  "/product/features": [DATA_SOURCES, ENRICH, CHECKS, SCORING, SEO, OUTREACH, EXPORT],
  "/product/workflow": [START, WHERE, DATA_SOURCES, CHECKS, EXPORT, SCORING],
  "/product/pricing": [FREE, COST, GROWTH, CANCEL, API, { q: "Is there country-based pricing?", a: "Lead27 has a Fair Pricing page that explains how country-based pricing works. Discount rates are shown as To be confirmed until the Lead27 team approves them, so ask the team for the current position." }],
  "/product/contact": [TALK, START, FREE, { q: "Can I ask for a demo?", a: "Yes. The Book a Demo option on this site sends your request to the Lead27 team, who follow up with you." }, API],
  "/pricing/fair-price-guarantee": [
    { q: "What is the Fair Pricing?", a: "It is Lead27 country-based pricing: the page explains how discounts by country work, who is eligible, how to apply, and a searchable table for every country." },
    { q: "What discount will my country get?", a: "Discount rates are not published yet. They show as To be confirmed until the Lead27 team approves them. Countries with no current data are reviewed case by case." },
    { q: "How do I apply?", a: "Follow the apply steps on this page, or contact the Lead27 team through the Contact page and mention your country." },
    COST, CANCEL,
  ],
  "/recognition": [
    { q: "Has Lead27 won any awards?", a: "No verified awards are listed yet. Lead27 only shows an award once it is real and checkable, with the exact title and year as issued." },
    { q: "Are the platforms on this page awards?", a: "No. They are public review and directory platforms where Lead27 may be reviewed in future. They carry no rating and are not awards." },
    { q: "Why do the platforms show No Rating Yet?", a: "Because no rating has been received. Lead27 does not invent titles, years, ratings or rankings." },
    { q: "How can I give feedback on Lead27?", a: "Tell the team how Lead27 works for you through the Share Your Feedback button on this page, which opens the Contact page." },
  ],
  "/platform-ecosystem/integrations": [
    { q: "What does this integrations directory list?", a: "The sources, run modes, built-in checks, exports and API connections that Lead27 describes today." },
    { q: "Which data sources does Lead27 use?", a: DATA_SOURCES.a },
    { q: "Are CRM or messaging integrations available?", a: "No third-party destination integrations, such as CRM or messaging tools, are confirmed yet. CSV export and organisation API keys are the ways to take leads into your own tools." },
    API, EXPORT,
  ],
  "/company/our-other-products": [
    { q: "What is on the Our Other Products page?", a: "It lists other software built by the team. The list is managed in Master Dashboard and appears on this page when it loads." },
    { q: "Are these products part of Lead27?", a: "They are separate products. Lead27 itself is the lead generation and prospect intelligence platform described across this site." },
    TALK,
  ],
};

/** FAQs for an internal page path, or null when the page should not show one. */
export function faqsFor(path: string): PageFaq[] | null {
  if (curated[path]) return curated[path];
  const p = pageByPath.get(path);
  if (!p) return null;
  // The FAQ page itself, the home page and the sitemap page already carry their own FAQ or are directory pages.
  if (p.path === "/" || p.path === "/frequently-asked-questions") return null;
  return fromPage(p);
}

export const labelFor = (path: string): string => {
  const p = pageByPath.get(path);
  return p ? categories[p.category]?.label ?? "FAQ" : "FAQ";
};
