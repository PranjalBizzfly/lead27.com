"use client";

/* Standalone Product pages (/product/[slug]) built from the landing sections + page-specific content.
   Copy is limited to facts already stated on lead27.com (sources, checks, plans, workflow). */

import { TypedText } from "@/components/TypedText";
import { useCallback, useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { PENDING_VIEW_KEY, SHOW_OFFERS_EVENT } from "@/lib/offer";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import type { SiteMenu } from "@/content/menu";
import { PRODUCT_PAGES, type ProductSlug } from "@/content/product-pages";
import {
  CheckPoly,
  ContactSection,
  EASE,
  Faq,
  FeatureList,
  LandingShell,
  Pricing,
  Sources,
  Workflow,
  type Go,
} from "./Landing";
import { LeadBoard } from "./product/LeadBoard";
import { FxLayer } from "@/components/fx/FxLayer";

const NAV_ORDER: ProductSlug[] = ["features", "workflow", "pricing", "faq", "contact"];

/* ---------- building blocks ---------- */
const reveal = { initial: { opacity: 0, y: 26, rotateX: 12, transformPerspective: 900 }, whileInView: { opacity: 1, y: 0, rotateX: 0 }, viewport: { once: true, amount: 0.2 } };

function PageHero({ slug, eyebrow, title, accent, lead, children, board, tabs }: { slug: ProductSlug; eyebrow: string; title: string; accent?: string; lead: string; children?: ReactNode; board?: string; tabs?: ReactNode }) {
  return (
    <section className="pp-hero" data-section={slug} data-board={!!board} data-dz-pause>
      <FxLayer />
      <div className="pp-grid-bg" aria-hidden="true" />
      <div className="hero-plane pp-plane" aria-hidden="true" />
      <div className="par-slow pp-par" aria-hidden="true"><div className="pp-orb pp-orb-a" /></div>
      <div className="par-fast pp-par" aria-hidden="true"><div className="pp-orb pp-orb-b" /></div>
      <div className="lpx-container relative z-10">
        <nav className="pp-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Product</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{PRODUCT_PAGES[slug].title}</span>
        </nav>
        <motion.span className="lpx-eyebrow" {...reveal} transition={{ duration: 0.45, ease: EASE }}>{eyebrow}</motion.span>
        <h1 className="pp-title">
          <TypedText text={title} accent={accent} accentClass="lpx-grad-text" />
        </h1>
        <motion.p className="pp-lead" {...reveal} transition={{ delay: 0.12, duration: 0.5, ease: EASE }}>{lead}</motion.p>
        {children && (
          <motion.div className="pp-hero-actions" {...reveal} transition={{ delay: 0.18, duration: 0.5, ease: EASE }}>
            {children}
          </motion.div>
        )}
        {board && (
          <motion.div className="pp-hero-board dz-tilt" data-tilt="7" initial={{ opacity: 0, y: 28, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: EASE }}>
            <LeadBoard query={board} />
          </motion.div>
        )}
        {tabs ?? <div className="pp-tabs" role="tablist" aria-label="Product pages">
          {NAV_ORDER.map((s) => (
            <Link key={s} href={`/product/${s}`} role="tab" aria-selected={s === slug} data-active={s === slug}>
              {PRODUCT_PAGES[s].title}
            </Link>
          ))}
        </div>}
      </div>
    </section>
  );
}

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <motion.div className="pp-heading" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <span className="ls-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </motion.div>
  );
}

type Card = { icon: string; title: string; body: string; points?: string[] };
function CardGrid({ cards, cols = 3 }: { cards: Card[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className="pp-cards" data-cols={cols}>
      {cards.map((c, i) => (
        <motion.article key={c.title} className="lpx-card pp-card pp-glass dz-tilt" {...reveal} transition={{ delay: (i % cols) * 0.06, duration: 0.45, ease: EASE }} whileHover={{ y: -4 }}>
          <span className="pp-card-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={c.icon} />
            </svg>
          </span>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          {c.points && (
            <ul>
              {c.points.map((p) => (
                <li key={p}>
                  <CheckPoly size={14} sw="2.6" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </motion.article>
      ))}
    </div>
  );
}

function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="pp-stats">
      {items.map((s, i) => (
        <motion.div key={s.label} className="pp-stat pp-glass dz-tilt" {...reveal} transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function CtaBand({ title, lead, onContact }: { title: string; lead: string; onEnter: Go; onContact: () => void }) {
  return (
    <section className="lpx-section">
      <div className="lpx-container">
        <motion.div className="pp-cta" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
          <div>
            <h2>{title}</h2>
            <p>{lead}</p>
          </div>
          <div className="pp-cta-actions">
            <button type="button" className="lpx-btn lpx-btn-ghost" onClick={onContact}>
              Talk To Our Team
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const I = {
  map: "M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  store: "M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 20v-6h6v6",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9S14.5 18.5 12 21c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z",
  check: "M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z",
  spark: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9",
  key: "M15 7a4 4 0 1 0-3.9 5L4 19v2h3v-2h2v-2h2l1.1-1.1A4 4 0 0 0 15 7z",
  server: "M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3",
  browser: "M3 5h18v14H3zM3 9h18M7 7h.01",
  shield: "M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
};

/* ---------- FAQ content ---------- */
const FAQ_GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Data & Sources",
    items: [
      { q: "What data sources does Lead27 support?", a: "Lead27 discovers and enriches business leads from Google Maps, LinkedIn, and IndiaMART, providing available contact details, company information, and business insights." },
      { q: "How are emails and phone numbers checked?", a: "Email checks cover syntax and domain MX records; phone checks cover number format. Lead27 shows these checks on each record so your team knows what has been verified." },
      { q: "What does enrichment add to a lead?", a: "Enrichment brings contact details and business context into one view: websites, reviews and social profiles alongside the business record." },
      { q: "Where do searches run?", a: "Searches can be queued for your worker machines so nothing needs to stay open in your browser, or run in the browser with the LeadGen extension installed and enabled." },
    ],
  },
  {
    title: "Scoring, Reports & Outreach",
    items: [
      { q: "How does AI Lead Scoring work?", a: "AI Lead Scoring ranks every lead by data quality, business potential, website health, and buying intent, so your team focuses on the prospects most likely to convert." },
      { q: "Does Lead27 generate SEO reports?", a: "Yes. Lead27 automatically audits each business website and generates an actionable SEO report, surfacing issues and digital growth opportunities you can pitch." },
      { q: "Can Lead27 help with outreach?", a: "Yes. Prepare personalized emails and follow-ups in a shared workspace, with drafts and email threads kept next to each lead." },
    ],
  },
  {
    title: "Plans, Team & Export",
    items: [
      { q: "Can I manage and export my leads?", a: "Yes. Organise prospects in My Leads and export them to CSV, with role-based access across your team." },
      { q: "Is there a free plan?", a: "Yes. The Free plan includes 3 scrape queries, website enrichment, the lead dashboard with CSV export, and 1 admin user." },
      { q: "What happens if I cancel?", a: "No hidden fees. Cancel before renewal and your plan runs to the end of the period you paid for." },
      { q: "Do you offer API access?", a: "Per-org API keys are included from the Pro plan, and API access is part of guided onboarding for teams that need it." },
    ],
  },
];

/* ---------- pages ---------- */
function FeaturesPage({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  const toDemo = () => document.getElementById("product-demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <>
      <PageHero slug="features" eyebrow="Product Features" title="Everything Your Next" accent="Opportunity Needs." lead="Find businesses, enrich contacts, and manage outreach in one workspace, from the first search to the first conversation." board="dentists in Pune">
        <button type="button" className="lpx-btn lpx-btn-ghost" onClick={toDemo}>Watch The Demo</button>
      </PageHero>
      <div className="ls-sources"><Sources /></div>
      <section className="lpx-section">
        <div className="lpx-container">
          <Stats items={[{ value: "3", label: "Lead Sources" }, { value: "7", label: "Role Modules" }, { value: "CSV", label: "One-Click Export" }, { value: "AI", label: "Lead Scoring" }]} />
        </div>
      </section>
      <FeatureList onEnter={onEnter} onDemo={toDemo} />
      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="CAPABILITIES" title="Built For The Whole Prospecting Workflow." lead="Every capability below is part of the Lead27 workspace your team signs into." />
          <CardGrid
            cards={[
              { icon: I.map, title: "Google Maps Discovery", body: "Turn an industry and location into a focused list of local businesses with address, phone and website." },
              { icon: I.linkedin, title: "LinkedIn Prospects", body: "Find companies and decision-makers for B2B outreach alongside your local results." },
              { icon: I.store, title: "IndiaMART Suppliers", body: "Reach manufacturers, traders and industrial suppliers listed on IndiaMART." },
              { icon: I.globe, title: "Website Enrichment", body: "Bring websites, reviews and social profiles into the same record as the contact details." },
              { icon: I.check, title: "Contact Checks", body: "Email syntax and domain MX checks, plus phone format checks, shown on every record." },
              { icon: I.spark, title: "AI Lead Scoring", body: "Rank leads by data quality, business potential, website health and buying intent." },
              { icon: I.chart, title: "SEO & Website Reports", body: "Audit each business website and surface issues and growth opportunities you can pitch." },
              { icon: I.mail, title: "Personalized Outreach", body: "Prepare personalized drafts, follow-ups and email threads in a shared workspace." },
              { icon: I.list, title: "My Leads & CSV Export", body: "Organise prospects in My Leads and export them to CSV whenever you need them." },
              { icon: I.users, title: "Team & Roles", body: "Full team access with 7 role modules so everyone sees the right work." },
              { icon: I.key, title: "Per-Org API Keys", body: "Connect Lead27 to your own tools with organisation-level API keys." },
              { icon: I.server, title: "Distributed Scrape Fleet", body: "Background workers handle the search, scaling up to unlimited queries on Business." },
            ]}
          />
        </div>
      </section>
      <CtaBand title="Ready To Find Better Leads?" lead="Start free with 3 scrape queries, or talk to our team about a plan for your volume." onEnter={onEnter} onContact={contact} />
    </>
  );
}

function WorkflowPage({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  return (
    <>
      <PageHero slug="workflow" eyebrow="How It Works" title="Search. Understand." accent="Connect." lead="Three steps take you from an idea of who to sell to, to organised, export-ready leads your team can act on." board="gyms in Bangalore">
      </PageHero>
      <Workflow onContact={contact} />
      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="STEP BY STEP" title="What Happens At Each Step." />
          <ol className="pp-steps">
            {[
              { n: "01", t: "Define Your Search", b: "Pick a source and describe who you are looking for. An industry and a location is enough.", p: ["Choose Google Maps, LinkedIn or IndiaMART", "Try examples like “dentists in Pune” or “gyms in Bangalore”", "Re-run recent searches with one click"] },
              { n: "02", t: "Build The Bigger Picture", b: "Lead27 collects each business record and enriches it with contact details and context.", p: ["Phone format and email domain checks", "Websites, reviews and social profiles", "AI lead scoring to rank what matters"] },
              { n: "03", t: "Take The Next Step", b: "Your leads arrive organised and ready for outreach, follow-up or export.", p: ["Save prospects to My Leads", "Personalized drafts and email threads", "Export to CSV for your CRM"] },
            ].map((s, i) => (
              <motion.li key={s.n} className="lpx-card pp-step pp-glass" {...reveal} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}>
                <span className="pp-step-n">{s.n}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.b}</p>
                  <ul>
                    {s.p.map((x) => (
                      <li key={x}><CheckPoly size={14} sw="2.6" />{x}</li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="WHERE IT RUNS" title="Run Searches The Way Your Team Works." lead="Choose where each search runs when you queue it." />
          <CardGrid
            cols={2}
            cards={[
              { icon: I.server, title: "Worker PC", body: "Queue searches for your worker machines. Nothing needs to stay open in your browser while background workers handle the search.", points: ["Deep coverage: sweep the whole city", "Automatic outreach when the search is done"] },
              { icon: I.browser, title: "This Browser", body: "Run a search directly in your browser with the LeadGen extension installed and enabled.", points: ["Quick, one-off lookups", "Set up the extension once, then reload"] },
            ]}
          />
        </div>
      </section>
      <CtaBand title="Ready To Scale Your Outbound Meetings?" lead="Create a free account and run your first search in minutes." onEnter={onEnter} onContact={contact} />
    </>
  );
}

type PView = "plans" | "fair" | "offers";
const VIEWS: { id: PView; label: string; hash: string }[] = [
  { id: "plans", label: "Pricing", hash: "#pricing" },
  { id: "fair", label: "Fair Pricing", hash: "#fair-pricing" },
  { id: "offers", label: "Offers", hash: "#pricing-offers" },
];
const viewFromHash = (h: string): PView | null => VIEWS.find((v) => v.hash === h)?.id ?? null;

/* Pricing / Fair Pricing / Offers switcher. Pricing is the default; #pricing-offers (and the Offers buttons around the site) open Offers. */
function PricingTabs({ view, onPick }: { view: PView; onPick: (v: PView) => void }) {
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = VIEWS.findIndex((v) => v.id === view);
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? VIEWS.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    const v = VIEWS[(n + VIEWS.length) % VIEWS.length];
    onPick(v.id);
    document.getElementById("pt-tab-" + v.id)?.focus();
  };
  return (
    <div className="pt-tabs" role="tablist" aria-label="Pricing sections" onKeyDown={key}>
      {VIEWS.map((v) => (
        <button key={v.id} id={"pt-tab-" + v.id} type="button" role="tab" aria-selected={view === v.id} aria-controls="pricing-view" tabIndex={view === v.id ? 0 : -1} data-active={view === v.id} onClick={() => onPick(v.id)}>
          {view === v.id && <motion.i layoutId="pt-pill" className="pt-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} aria-hidden="true" />}
          <span>{v.label}</span>
        </button>
      ))}
    </div>
  );
}

function PricingPage({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  const [view, setView] = useState<PView>("plans");
  const aim = useCallback((smooth: boolean) => {
    const el = document.getElementById("pricing-view");
    if (el) el.scrollIntoView({ behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto", block: "start" });
  }, []);
  const pick = (v: PView) => {
    setView(v);
    history.replaceState(null, "", VIEWS.find((x) => x.id === v)!.hash);
    window.setTimeout(() => aim(true), 60);
  };
  useEffect(() => {
    const timers: number[] = [];
    // Read the address after mount (so server and first client render match): #pricing-offers or #fair-pricing pick a tab.
    const fromHash = () => {
      let pending: string | null = null;
      try { pending = sessionStorage.getItem(PENDING_VIEW_KEY); sessionStorage.removeItem(PENDING_VIEW_KEY); } catch { /* ignore */ }
      const v = viewFromHash(window.location.hash) ?? (pending === "offers" ? "offers" : null);
      if (v) { setView(v); timers.push(...[250, 900, 1800].map((ms) => window.setTimeout(() => aim(false), ms))); }
    };
    timers.push(window.setTimeout(fromHash, 0));
    const showOffers = () => setView("offers");
    window.addEventListener(SHOW_OFFERS_EVENT, showOffers);
    window.addEventListener("hashchange", fromHash);
    return () => { timers.forEach(window.clearTimeout); window.removeEventListener(SHOW_OFFERS_EVENT, showOffers); window.removeEventListener("hashchange", fromHash); };
  }, [aim]);
  const rows: [string, string, string, string][] = [
    ["Scrape queries", "3", "50 / month", "Unlimited"],
    ["Website enrichment", "✓", "✓", "✓"],
    ["Lead dashboard & CSV export", "✓", "✓", "✓"],
    ["Users", "1 admin user", "Full team", "Full team"],
    ["Role modules", "-", "7", "7"],
    ["AI lead scoring & outreach", "-", "✓", "✓"],
    ["SEO & website-build reports", "-", "✓", "✓"],
    ["Per-org API keys", "-", "✓", "✓"],
    ["Distributed scrape fleet", "-", "-", "✓"],
    ["Multi-source (LinkedIn, IndiaMART)", "-", "-", "✓"],
    ["Priority support & SLA", "-", "-", "✓"],
    ["Dedicated success manager", "-", "-", "✓"],
  ];
  return (
    <>
      <PageHero slug="pricing" eyebrow="Pricing" title="Simple, Honest" accent="Pricing." lead="Choose the plan for your team and scale as you grow. No hidden fees. Cancel before renewal and your plan runs to the end of the period you paid for." tabs={<></>} />
      <div className="pt-bar"><div className="lpx-container"><PricingTabs view={view} onPick={pick} /></div></div>
      <div id="pricing-view" role="tabpanel" aria-labelledby={"pt-tab-" + view} className="pt-view" style={{ scrollMarginTop: 150 }}>
        <motion.div key={view} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div id="pricing" style={{ scrollMarginTop: 150 }}><Pricing onEnter={onEnter} onContact={contact} part={view} /></div>
      {view === "plans" && <>
      <div className="lpx-container">
        <motion.div className="fp-promo lpx-card" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
          <div>
            <h3>Fair Pricing</h3>
            <p>Pricing adjusted by country. See whether your country qualifies for a discount.</p>
          </div>
          <Link className="lpx-btn lpx-btn-ghost" href="/pricing/fair-price-guarantee">Check Your Country</Link>
        </motion.div>
      </div>
      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="COMPARE PLANS" title="Everything In Each Plan." />
          <motion.div className="pp-table-wrap lpx-card pp-glass" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
            <table className="pp-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Free<small>₹0/mo</small></th>
                  <th scope="col" data-featured="true">Pro<small>₹2,999/mo</small></th>
                  <th scope="col">Business<small>₹9,999/mo</small></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i} data-featured={i === 1} data-yes={c === "✓"} data-no={c === "-"}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>
      </>}
        </motion.div>
      </div>
      <Faq kicker="Billing" title="Pricing Questions" items={FAQ_GROUPS[2].items} />
      <CtaBand title="Not Sure Which Plan Fits?" lead="Tell us how many leads you need each month and we’ll help you choose." onEnter={onEnter} onContact={contact} />
    </>
  );
}

function FaqPage({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  return (
    <>
      <PageHero slug="faq" eyebrow="Help Centre" title="Frequently Asked" accent="Questions." lead="Everything you need to know about Lead27 sources, enrichment, scoring, plans and exports." />
      {FAQ_GROUPS.map((g) => (
        <Faq key={g.title} kicker={g.title} title={g.title === "Data & Sources" ? "Where Your Leads Come From" : g.title === "Scoring, Reports & Outreach" ? "From Data To Conversations" : "Plans, Team And Exports"} items={g.items} />
      ))}
      <section className="lpx-section">
        <div className="lpx-container">
          <CardGrid
            cols={3}
            cards={[
              { icon: I.chat, title: "Talk To Our Team", body: "Tell us what you sell and where you prospect and we’ll reply with the right setup." },
              { icon: I.clock, title: "Guided Onboarding", body: "Get help setting up roles, sources and your first searches." },
              { icon: I.shield, title: "Role-Based Setup", body: "Give every teammate the access they need with role modules." },
            ]}
          />
        </div>
      </section>
      <CtaBand title="Still Have A Question?" lead="Our team is happy to help. Send us a message and we’ll reach out shortly." onEnter={onEnter} onContact={contact} />
    </>
  );
}

function ContactPage({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  return (
    <>
      <PageHero slug="contact" eyebrow="Contact" title="Let’s Build Your" accent="Prospecting Engine." lead="Tell us what your team sells, where you prospect, and how many leads you need each month. We’ll get back to you shortly." />
      <ContactSection />
      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="WHAT HAPPENS NEXT" title="From Message To First Search." />
          <ol className="pp-steps pp-steps-row">
            {[
              { n: "01", t: "Send Your Request", b: "Share your industry, target regions and monthly lead volume." },
              { n: "02", t: "We Reach Out", b: "Our team replies to plan sources, roles and the right Lead27 plan." },
              { n: "03", t: "Guided Onboarding", b: "Set up your workspace, API access and your first searches together." },
            ].map((s, i) => (
              <motion.li key={s.n} className="lpx-card pp-step pp-glass" {...reveal} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}>
                <span className="pp-step-n">{s.n}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.b}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <Faq kicker="Before You Write" title="Common Questions" items={[FAQ_GROUPS[0].items[0], FAQ_GROUPS[2].items[1], FAQ_GROUPS[2].items[3]]} />
      <CtaBand title="Prefer To Explore On Your Own?" lead="Start free with 3 scrape queries and see the workflow for yourself." onEnter={onEnter} onContact={contact} />
    </>
  );
}

export function ProductPage({ slug, menu, faq }: { slug: ProductSlug; menu: SiteMenu; faq?: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <LandingShell menu={menu} page={slug} faq={faq}>
      {({ onEnter, contact }) =>
        slug === "features" ? <FeaturesPage onEnter={onEnter} contact={contact} />
        : slug === "workflow" ? <WorkflowPage onEnter={onEnter} contact={contact} />
        : slug === "pricing" ? <PricingPage onEnter={onEnter} contact={contact} />
        : slug === "faq" ? <FaqPage onEnter={onEnter} contact={contact} />
        : <ContactPage onEnter={onEnter} contact={contact} />
      }
    </LandingShell>
    </MotionConfig>
  );
}
