import { PLANS } from "@/content/plans";
import { activeOffers } from "@/content/offers";
import { upcomingCampaigns } from "@/content/campaigns";
import { DISCOUNTS_APPROVED } from "@/content/fair-price";
import { DEMO } from "@/lib/demo";
import type { ChatLink, Topic } from "./types";

/* Every answer below restates something the site already publishes: the home, product and pricing pages, the plan cards (PLANS),
   the offers feed and the Fair Pricing page. Prices, plan contents and offers are read from their data files so the chat
   cannot drift from the Pricing page. Where the site does not say something, the answer says so and points to the team. */

const inr = (n: number, c: string) => new Intl.NumberFormat("en-IN", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n);
const plan = (id: string) => PLANS.find((p) => p.id === id);
const planLine = (id: string) => {
  const p = plan(id);
  return p ? `${p.name} (${p.monthlyPrice === 0 ? "free" : `${inr(p.monthlyPrice, p.currency)}/month`}): ${p.desc} It includes ${p.features.join(", ")}.` : "";
};
const shortDate = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

const L = {
  pricing: { href: "/pricing", label: "View pricing" } as ChatLink,
  features: { href: "/product/features", label: "See features" } as ChatLink,
  workflow: { href: "/product/workflow", label: "How it works" } as ChatLink,
  faq: { href: "/product/faq", label: "Read the FAQ" } as ChatLink,
  contact: { href: "/product/contact", label: "Contact the team" } as ChatLink,
  demo: { href: "#book-demo", label: "Book a demo", demo: true } as ChatLink,
  offers: { href: "/pricing#pricing-offers", label: "See offers" } as ChatLink,
  deals: { href: "/live-deals", label: "All offers & deals" } as ChatLink,
  fair: { href: "/pricing/fair-price-guarantee", label: "Find your country" } as ChatLink,
  lead27: { href: "/lead27", label: "Explore Lead27" } as ChatLink,
};

export const TOPICS: Topic[] = [
  { id: "overview", chip: "What is Lead27?", primary: true,
    keys: [["what lead27", 4], ["about lead27", 4], ["about product", 4], ["your product", 4], ["about service", 4], ["your service", 4], ["about company", 3], ["what product", 3], ["what service", 3], ["who lead27", 3], ["overview", 3], ["introduce", 3], ["lead27", 2], ["lead generation", 3], ["how help", 2]],
    answer: () => ({ text: "Lead27 is a lead generation workspace. It finds businesses from Google Maps, LinkedIn and IndiaMART, adds contact details and company context, scores every lead with AI, and lets you organise and export them. Your team can then reach out from a shared workspace.", links: [L.lead27, L.features], followups: ["sources", "features", "howitworks"] }) },
  { id: "howitworks", chip: "How does it work?", primary: true,
    keys: [["how work", 4], ["how use", 4], ["how start", 3], ["how begin", 3], "workflow", ["step", 2], "process", ["get started", 3], "signup", ["how find", 3]],
    answer: () => ({ text: "It is three steps. 1) Define your search: pick an industry and a location. 2) Build the bigger picture: Lead27 enriches each lead with contact details, website and business context. 3) Take the next step: work from organised, export-ready lead lists and prepare outreach.", links: [L.workflow, L.demo], followups: ["scoring", "export", "demo"] }) },
  { id: "sources", chip: "Which platforms do you cover?", primary: true,
    keys: [["which platform", 4], ["what platform", 4], ["data platform", 4], "googlemaps", "linkedin", "indiamart", ["where lead", 3], ["lead come", 3], "platform", ["data from", 3]],
    answer: () => ({ text: "Lead27 discovers and enriches business leads from Google Maps, LinkedIn and IndiaMART, with the available contact details, company information and business insights. The Business plan lists multi-source access (LinkedIn, IndiaMART). If you need to know what a specific plan covers, the pricing page lists it.", links: [L.pricing, L.features], followups: ["check", "pricing", "demo"] }) },
  { id: "features", chip: "What features are there?", primary: true,
    keys: [["what feature", 4], "feature", ["can do", 2], ["what include", 2], "capability", "function", ["tool", 2]],
    answer: () => ({ text: "The main features: finding leads from Google Maps, LinkedIn and IndiaMART; checking email syntax and domain, and phone format; websites, reviews and social profiles in one view; AI lead scoring; automatic SEO reports for each business website; My Leads with CSV export; personalised email drafts and threads; and team access with roles.", links: [L.features, L.workflow], followups: ["scoring", "seo", "export"] }) },
  { id: "scoring", chip: "How does AI lead scoring work?",
    keys: [["scoring", 5], ["how score", 4], ["rank lead", 4], ["prioritise lead", 4], ["best lead", 3], ["which lead", 3], ["buying intent", 4], ["lead quality", 3], "intent"],
    answer: () => ({ text: "AI lead scoring ranks every lead by data quality, business potential, website health and buying intent, so your team can focus on the prospects most likely to convert. The Pro plan lists AI lead scoring and outreach.", links: [L.features, L.pricing], followups: ["seo", "export", "growth"] }) },
  { id: "check", chip: "Are contact details checked?",
    keys: [["check", 3], ["check email", 4], ["email accurate", 4], ["phone check", 4], ["bounce", 3], ["real email", 3], ["contact detail", 3], "enrich", "enrichment", ["email address", 3], ["valid email", 4]],
    answer: () => ({ text: "Lead27 adds the contact details that are available and runs checks: email syntax and domain (MX records), and phone number format. It also brings in websites, reviews and social profiles for context. These are format and domain checks, so they do not promise that every address will receive mail.", links: [L.features, L.faq], followups: ["scoring", "export", "sources"] }) },
  { id: "seo", chip: "Do you make SEO reports?",
    keys: [["seo", 5], ["website audit", 4], ["site audit", 4], ["website health", 3], ["digital growth", 3], ["website report", 4], ["website build", 3]],
    answer: () => ({ text: "Lead27 audits each business website and generates an actionable SEO report, surfacing issues and digital growth opportunities you can pitch. SEO and website-build reports are listed on the Pro plan.", links: [L.features, L.pricing], followups: ["scoring", "growth", "pricing"] }) },
  { id: "export", chip: "Can I manage and export leads?",
    keys: [["export", 5], ["manage lead", 4], ["organise lead", 4], ["save lead", 3], ["lead dashboard", 4], ["lead list", 3], ["store lead", 3], ["lead database", 3]],
    answer: () => ({ text: "Organise your prospects in My Leads and export them to CSV. The Free plan includes the lead dashboard and CSV export, and access can be role-based across your team.", links: [L.features, L.pricing], followups: ["team", "scoring", "pricing"] }) },
  { id: "outreach", chip: "Can I email my leads?",
    keys: [["outreach", 5], ["email lead", 4], ["email draft", 4], ["cold email", 4], ["follow up", 3], ["email thread", 4], ["personalised email", 4], ["email campaign", 4], "email"],
    answer: () => ({ text: "Lead27 helps you prepare personalised email drafts and follow-ups, with email threads kept in a shared workspace. The Pro plan lists AI lead scoring and outreach. I do not have details beyond that, such as sending limits, so the team can confirm those.", links: [L.features, L.contact], followups: ["growth", "team", "demo"] }) },
  { id: "team", chip: "Can my team use it?",
    keys: [["team", 1.5], ["admin", 3], ["user", 3], ["team use", 4], ["team access", 5], ["role module", 4], ["role based", 4], ["how many team", 5], ["more team", 4], ["add team", 4], ["multiple team", 4], ["shared workspace", 4]],
    answer: () => ({ text: "Lead27 has team access and shared workspaces, with role-based access. The Free plan has 1 admin user, and the Pro plan lists a full team with 7 role modules. The Business plan adds a dedicated success manager and priority support.", links: [L.pricing], followups: ["pricing", "growth", "scale"] }) },
  { id: "limits", chip: "How many leads can I get?",
    keys: [["how many lead", 6], ["how many query", 6], ["how many search", 6], ["lead monthly", 5], ["query monthly", 5], ["scrape query", 6], "quota", "limit", "volume", ["how much data", 4]],
    answer: () => {
      const q = PLANS.map((p) => { const f = p.features.find((x) => /quer/i.test(x)); return f ? `${p.name}: ${f}` : null; }).filter(Boolean);
      return { text: `Plans are sized in scrape queries. ${q.join("; ")}. I do not have a figure for how many leads each query returns, so please ask the team if that matters for your plan.`, links: [L.pricing, L.contact], followups: ["compare", "growth", "scale"] };
    } },
  { id: "pricing", chip: "Pricing", primary: true,
    keys: [["price", 3], ["plan", 3], ["price plan", 5], ["how price", 3], ["monthly", 3], ["yearly", 3], ["hidden fee", 4], ["worth", 2], ["buy", 3]],
    answer: () => {
      const y = PLANS.filter((p) => p.yearlyPrice);
      return { text: `Lead27 has ${PLANS.length} plans. Monthly list prices: ${PLANS.map((p) => `${p.name} ${p.monthlyPrice === 0 ? "₹0" : inr(p.monthlyPrice, p.currency)}`).join(", ")}.${y.length ? ` Annual billing is available on the pricing page, where you can switch between monthly and yearly totals.` : ""} Each plan lists exactly what it includes, and there are no hidden fees.`, links: [L.pricing], followups: ["free", "compare", "offers"] };
    } },
  { id: "free", chip: "Is there a free plan?", primary: true,
    keys: [["free", 5], ["free plan", 6], ["without pay", 3], ["credit card", 4], ["no card", 4], ["try before", 4], ["free credit", 4]],
    answer: () => { const p = plan("free"); return { text: p ? `The ${p.name} plan costs nothing and needs no credit card. It includes ${p.features.join(", ")}.` : "Yes, there is a free plan. See the pricing page for what it includes.", links: [L.pricing], followups: ["growth", "compare", "demo"] }; } },
  { id: "growth", chip: "What is in Pro?",
    keys: [["pro", 6], ["pro plan", 7], ["growth", 6], ["growth plan", 7], ["middle plan", 3], ["popular plan", 3]],
    answer: () => ({ text: planLine("growth") || "See the pricing page for the Pro plan.", links: [L.pricing], followups: ["scale", "compare", "offers"] }) },
  { id: "scale", chip: "What is in Business?",
    keys: [["business plan", 7], ["scale", 6], ["scale plan", 7], ["enterprise", 5], ["unlimited", 5], ["sla", 5], ["high volume", 5], ["biggest plan", 4], ["success manager", 5], ["priority support", 5]],
    answer: () => ({ text: planLine("scale") || "See the pricing page for the Business plan.", links: [L.pricing, L.contact], followups: ["growth", "compare", "demo"] }) },
  { id: "compare", chip: "Which plan should I choose?",
    keys: [["compare", 4], ["which plan", 6], ["right plan", 5], ["plan difference", 5], ["upgrade", 4], ["downgrade", 4], ["free vs", 4], ["growth vs", 4], ["pro vs", 4]],
    answer: () => ({ text: `A simple guide from the plan cards: ${PLANS.map((p) => `${p.name}: ${p.desc.charAt(0).toLowerCase()}${p.desc.slice(1)}`).join(" ")} If you are unsure, the Free plan is a risk-free place to start, and a demo can help you decide.`, links: [L.pricing, L.demo], followups: ["free", "growth", "scale"] }) },
  { id: "offers", chip: "Any offers right now?", primary: true,
    keys: [["offer", 6], ["promo code", 4], ["running offer", 5], ["special price", 4], ["cheaper", 3], ["black friday", 5], ["limited time", 4]],
    answer: ({ today }) => {
      const live = activeOffers(today);
      const next = upcomingCampaigns(today, 3).filter((c) => !c.live);
      if (live.length) return { text: `Live now: ${live.map((o) => `${o.name}${o.benefit ? ` (${o.benefit})` : ""}, until ${shortDate(o.endDate)}`).join("; ")}. Open the offers section for the full details and terms.`, links: [L.offers, L.deals], followups: ["pricing", "fair", "demo"] };
      return { text: `There is no confirmed offer running right now. We only list offers once the team has verified them.${next.length ? ` Coming up on the calendar: ${next.map((c) => `${c.name} (from ${shortDate(c.startDate)})`).join(", ")}. Details are announced when each one is confirmed.` : ""}`, links: [L.deals, L.offers], followups: ["pricing", "free", "fair"] };
    } },
  { id: "fair", chip: "Fair price for my country",
    keys: [["fair", 6], ["fair price", 7], ["fair pricing", 7], ["country price", 5], ["my country", 5], ["gdp", 5], ["world bank", 5], ["regional pricing", 5], ["india price", 3]],
    answer: () => ({ text: `The Fair Pricing looks at the country where your business is based, using GDP per capita from the World Bank, to find which pricing tier applies. ${DISCOUNTS_APPROVED ? "The tier rates are on the page." : "The discount rates are still to be confirmed, so no percentages are published yet."} You can check which tier your country falls in.`, links: [L.fair, L.pricing], followups: ["pricing", "offers", "contact"] }) },
  { id: "cancel", chip: "Can I cancel?",
    keys: [["cancel", 6], ["refund", 4], ["renew", 5], ["renewal", 5], ["billing", 5], ["invoice", 4], ["money back", 5], ["auto renew", 5]],
    answer: () => ({ text: "You can cancel before renewal, and your plan runs to the end of the period you paid for. For refunds or billing details, such as invoices, please ask the team, because I do not have those policies.", links: [L.contact, L.pricing], followups: ["pricing", "contact"] }) },
  { id: "demo", chip: "Book a demo", primary: true,
    keys: [["demo", 6], ["book demo", 7], ["live demo", 6], ["walk through", 4], ["schedule call", 4], ["product tour", 5]],
    answer: () => ({ text: `You can book a ${DEMO.durationLabel} live demo. Pick a weekday time that suits you, and the team confirms the final time by email.`, links: [L.demo, L.contact], followups: ["pricing", "features", "contact"] }) },
  { id: "contact", chip: "Talk to the team", primary: true,
    keys: [["contact", 5], ["support", 5], ["help", 3], ["human", 4], ["customer care", 5], ["sales", 5], ["call", 3], ["phone", 3], ["email address", 3], ["talk person", 4], ["customer service", 5], ["reach team", 5], ["speak agent", 5]],
    answer: () => ({ text: "Happy to connect you. Send the team a message through the contact page and they will reply, or write to contact@lead27.com. You can also book a demo.", links: [L.contact, L.demo], followups: ["demo", "pricing"] }) },
  { id: "api", chip: "Is there an API or integrations?",
    keys: [["api", 6], ["api key", 7], ["integration", 5], ["crm", 4], ["webhook", 5], ["connect to", 3], ["developer", 5]],
    answer: () => ({ text: "The Pro plan lists per-organisation API keys. I do not have details on documentation, endpoints or specific integrations such as a CRM connection, so please ask the team before you plan around them.", links: [L.pricing, L.contact], followups: ["growth", "contact", "demo"] }) },
  { id: "privacy", chip: "Privacy and security",
    keys: [["privacy", 5], ["data safe", 5], ["data security", 6], ["gdpr", 5], ["terms use", 5], ["privacy policy", 7], ["legal", 3]],
    answer: () => ({ text: "I do not have specific security or compliance details to share. The Privacy Policy and Terms of Use are published on the site, and the team can answer anything more specific.", links: [{ href: "/privacy-policy", label: "Privacy Policy" }, { href: "/terms-of-use", label: "Terms of Use" }, L.contact], followups: ["contact", "demo"] }) },
  { id: "recognition", chip: "Awards and recognition",
    keys: [["recognition", 5], ["award", 5], ["rating", 4], ["customer review", 5], ["testimonial", 5], ["trusted by", 5], ["case study", 5]],
    answer: () => ({ text: "We only publish recognition that has been verified, so the Recognition page shows what is confirmed right now. I will not quote awards or ratings that are not listed there.", links: [{ href: "/recognition", label: "See Recognition" }], followups: ["demo", "overview"] }) },
  { id: "hello", chip: "Say hello",
    keys: [["hello", 5], ["hi", 5], ["hey", 5], ["good morning", 5], ["good afternoon", 5], ["good evening", 5], ["namaste", 5]],
    answer: () => ({ text: "Hello! I can tell you about what Lead27 does, which platforms it covers, plans and prices, offers, the Fair Pricing, and how to book a demo. What would you like to know?", followups: ["overview", "pricing", "demo"] }) },
  { id: "thanks", chip: "Thanks",
    keys: [["thank", 6], ["great", 3], ["awesome", 4], ["perfect", 4], ["helpful", 4], ["nice", 3]],
    answer: () => ({ text: "You are welcome! If anything else comes to mind, ask away. You can also book a demo whenever you are ready.", links: [L.demo], followups: ["pricing", "features"] }) },
  { id: "bye", chip: "Goodbye",
    keys: [["goodbye", 6], ["see later", 4]],
    answer: () => ({ text: "Goodbye, and thanks for stopping by. The team is here whenever you need them.", links: [L.contact] }) },
];

export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]));
/** Topics shown as buttons when the chat opens. */
export const PRIMARY_TOPICS = TOPICS.filter((t) => t.primary);
