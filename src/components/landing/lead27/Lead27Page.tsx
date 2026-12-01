"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import type { SiteMenu } from "@/content/menu";
import { Faq, LandingShell, MEDIA, Pricing, SIGNUP_URL, type Go } from "../Landing";
import { PromoPopup } from "./PromoPopup";

/* Dedicated Lead27 product landing page (/lead27). Every capability, integration and price here comes from
   the existing site content (Landing.tsx PLANS/FAQS/FEATURES and the product pages). Nothing is invented. */

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const P = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-6",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  layers: "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3",
  browser: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Head({ kicker, title, accent, lead, center = true }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`l7-head${center ? " l7-head-c" : ""}`}>
      <span className="l7-kicker">{kicker}</span>
      <h2 className="l7-h2">{title} {accent && <span className="lpx-grad-text">{accent}</span>}</h2>
      {lead && <p className="l7-lead">{lead}</p>}
    </Reveal>
  );
}

/* ---------- sections ---------- */

function Hero({ onEnter, explore }: { onEnter: Go; explore: () => void }) {
  const reduced = useReducedMotion();
  return (
    <section className="l7-hero" data-section="home" id="top">
      <div className="l7-hero-bg" aria-hidden="true"><div className="l7-grid" /><div className="l7-orb l7-orb-a" /><div className="l7-orb l7-orb-b" /></div>
      <div className="lpx-container l7-hero-in">
        <div className="l7-hero-copy">
          <Reveal><span className="l7-badge"><span className="l7-dot" /> Lead Generation &amp; Prospect Intelligence</span></Reveal>
          <Reveal delay={0.05}>
            <h1 className="l7-h1">Turn any industry and city into <span className="lpx-grad-text">ready-to-reach leads.</span></h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="l7-hero-lead">
              Lead27 discovers businesses from Google Maps, LinkedIn and IndiaMART, enriches them with contact checks, websites and
              social profiles, scores them with AI and keeps your whole team working from one organised lead list.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="l7-hero-actions">
            <button type="button" className="l7-btn l7-btn-primary l7-btn-lg" onClick={() => onEnter("apply")}>Get Started Free <Icon d={P.arrow} size={16} /></button>
            <button type="button" className="l7-btn l7-btn-ghost l7-btn-lg" onClick={explore}>Explore Features</button>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="l7-hero-ticks">
              <li><Icon d={P.check} size={15} /> Free plan available</li>
              <li><Icon d={P.check} size={15} /> No credit card required</li>
              <li><Icon d={P.check} size={15} /> CSV export</li>
            </ul>
          </Reveal>
        </div>

        <motion.div
          className="l7-dash"
          initial={{ opacity: 0, y: reduced ? 0 : 40, rotateX: reduced ? 0 : 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.9, delay: 0.15, ease: EASE }}
        >
          <div className="l7-dash-frame">
            <div className="l7-chrome"><i /><i /><i /><span>app.lead27.com · Search</span></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.discovery} alt="Lead27 search screen: choose an industry, location and source to discover leads" width={1400} height={875} fetchPriority="high" />
          </div>
          <div className="l7-float l7-float-a">
            <span className="l7-float-ico"><Icon d={P.spark} size={16} /></span>
            <span><b>AI Lead Scoring</b><small>Quality, potential, website health, intent</small></span>
          </div>
          <div className="l7-float l7-float-b">
            <span className="l7-float-ico"><Icon d={P.check} size={16} /></span>
            <span><b>Contact checks</b><small>Email syntax &amp; MX · phone format</small></span>
          </div>
          <div className="l7-float l7-float-c">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/google-maps.webp" alt="" width={20} height={20} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/linkedin.svg" alt="" width={20} height={20} />
            <span>+ IndiaMART</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const cards = [
    { icon: P.target, title: "What Lead27 is", body: "A lead generation and prospect intelligence platform. You describe who you want to reach; Lead27 finds the businesses, fills in what it can about them and organises the results for your team." },
    { icon: P.layers, title: "What it solves", body: "No more copying listings into spreadsheets, checking contacts by hand or guessing who to call first. Discovery, enrichment, scoring and export happen in one workspace." },
    { icon: P.users, title: "Who it is for", body: "Sales teams, agencies and founders who prospect local businesses, B2B companies or suppliers, and want a shared, organised list instead of scattered research." },
  ];
  return (
    <section className="l7-sec" data-section="about" id="about">
      <div className="lpx-container">
        <Head kicker="About Lead27" title="One workspace for the whole" accent="prospecting job." lead="From the first search to the exported list, Lead27 replaces manual research with a repeatable workflow." />
        <div className="l7-grid3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="l7-card">
              <span className="l7-card-ico"><Icon d={c.icon} /></span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: P.search, title: "Lead Discovery", body: "Turn an industry and location into a focused prospect list from Google Maps, LinkedIn and IndiaMART. Background workers handle the search." },
  { icon: P.spark, title: "Lead Enrichment", body: "Bring websites, reviews and social profiles into the same record as the contact details." },
  { icon: P.chart, title: "Business Intelligence", body: "AI Lead Scoring ranks leads by data quality, business potential, website health and buying intent. SEO and website reports surface issues you can pitch." },
  { icon: P.folder, title: "Lead Organization", body: "Keep every prospect in My Leads, a lead dashboard your team shares instead of separate spreadsheets." },
  { icon: P.phone, title: "Contact Information", body: "Available emails and phone numbers on every record, with email syntax and domain MX checks and phone format checks." },
  { icon: P.mail, title: "Lead Management", body: "Prepare personalized drafts, follow-ups and email threads, give teammates role-based access and export to CSV whenever you need." },
];

function Features() {
  return (
    <section className="l7-sec l7-sec-alt" data-section="features" id="features">
      <div className="lpx-container">
        <Head kicker="Core Features" title="Everything between a search and a" accent="qualified lead." />
        <div className="l7-grid3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06} className="l7-card l7-feature">
              <span className="l7-card-ico"><Icon d={f.icon} /></span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", icon: P.search, title: "Discover", body: "Pick an industry, a location and a source. Lead27 collects matching businesses for you." },
    { n: "02", icon: P.spark, title: "Enrich", body: "Contact checks, websites, reviews and social profiles are added to each lead, and AI scores it." },
    { n: "03", icon: P.folder, title: "Organize", body: "Results land in My Leads, ranked and ready to filter, shared with your team by role." },
    { n: "04", icon: P.mail, title: "Manage Leads", body: "Draft personalized outreach, follow up in email threads and export to CSV." },
  ];
  return (
    <section className="l7-sec" data-section="workflow" id="how-it-works">
      <div className="lpx-container">
        <Head kicker="How It Works" title="Discover → Enrich → Organize →" accent="Manage." lead="Four steps, one workspace. Each step feeds the next automatically." />
        <ol className="l7-steps">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="l7-step">
              <div className="l7-step-top">
                <span className="l7-step-ico"><Icon d={s.icon} /></span>
                <span className="l7-step-n">{s.n}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Integrations() {
  const items: { logo?: string; icon?: string; title: string; tag: string; body: string }[] = [
    { logo: "/logos/google-maps.webp", title: "Google Maps", tag: "Source", body: "Local businesses with address, phone and website, found by industry and location." },
    { logo: "/logos/linkedin.svg", title: "LinkedIn", tag: "Source", body: "Companies and decision-makers for B2B outreach alongside your local results." },
    { logo: "/logos/indiamart.png", title: "IndiaMART", tag: "Source", body: "Manufacturers, traders and industrial suppliers listed on IndiaMART." },
    { icon: P.browser, title: "LeadGen Browser Extension", tag: "Run mode", body: "Run a quick search directly in your browser once the extension is installed and enabled." },
    { icon: P.server, title: "Worker PC", tag: "Run mode", body: "Queue searches for your worker machines. Nothing needs to stay open in your browser." },
    { icon: P.key, title: "Per-Org API Keys", tag: "Connect", body: "Connect Lead27 to your own tools with organisation-level API keys (Growth plan and above)." },
    { icon: P.download, title: "CSV Export", tag: "Export", body: "Take your lead list into any CRM or spreadsheet with a CSV export from My Leads." },
  ];
  return (
    <section className="l7-sec l7-sec-alt" data-section="integrations" id="integrations">
      <div className="lpx-container">
        <Head kicker="Integrations" title="Works with the sources" accent="you prospect on." lead="Lead27 collects from the platforms below, runs where it suits you and hands the results to your own tools." />
        <div className="l7-integ">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 0.05} className="l7-integ-card">
              <div className="l7-integ-top">
                <span className="l7-integ-logo">
                  {it.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={it.logo} alt="" width={30} height={30} />
                  ) : (
                    <Icon d={it.icon!} size={22} />
                  )}
                </span>
                <span className="l7-tag">{it.tag}</span>
              </div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Screens() {
  const shots = [
    { key: "search", label: "Search", src: MEDIA.discovery, title: "Define your search", body: "Choose an industry, location and source, then let the background workers collect results." },
    { key: "leads", label: "My Leads", src: MEDIA.enrichment, title: "Review enriched leads", body: "Contact checks, websites and AI scores side by side, ready to filter and export." },
    { key: "email", label: "Outreach", src: MEDIA.outreach, title: "Start the conversation", body: "Prepare personalized drafts and follow-ups for the leads you choose." },
  ];
  const [cur, setCur] = useState(0);
  const s = shots[cur];
  return (
    <section className="l7-sec" data-section="screens" id="screenshots">
      <div className="lpx-container">
        <Head kicker="Product Screens" title="See Lead27" accent="in action." />
        <div className="l7-tabs" role="tablist" aria-label="Product screenshots">
          {shots.map((x, i) => (
            <button key={x.key} type="button" role="tab" id={`l7-tab-${x.key}`} aria-selected={i === cur} aria-controls="l7-shot" onClick={() => setCur(i)}>
              {x.label}
            </button>
          ))}
        </div>
        <Reveal>
          <div className="l7-shot" id="l7-shot" role="tabpanel" aria-labelledby={`l7-tab-${s.key}`}>
            <div className="l7-shot-copy">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
            <motion.div key={s.key} className="l7-dash-frame" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <div className="l7-chrome"><i /><i /><i /><span>Lead27 · {s.label}</span></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={`Lead27 ${s.label} screen`} width={1400} height={875} loading="lazy" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: P.clock, title: "Save research time", body: "Background workers run the searches and enrichment, so your team stops copying listings by hand." },
    { icon: P.target, title: "Find the right prospects", body: "AI scoring puts the leads with the best data and potential at the top of the list." },
    { icon: P.check, title: "Reach out with confidence", body: "Email and phone checks flag weak contact details before you spend time on them." },
    { icon: P.users, title: "Keep the team aligned", body: "One shared lead list with role-based access instead of spreadsheets on every laptop." },
  ];
  return (
    <section className="l7-sec l7-sec-alt" data-section="benefits" id="benefits">
      <div className="lpx-container l7-benefits">
        <Head center={false} kicker="Benefits" title="Spend your time on conversations," accent="not research." lead="Lead27 takes over the repetitive part of lead generation so your team can focus on the prospects worth talking to." />
        <div className="l7-ben-list">
          {items.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="l7-ben">
              <span className="l7-card-ico"><Icon d={b.icon} /></span>
              <div><h3>{b.title}</h3><p>{b.body}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  { q: "What is Lead27?", a: "Lead27 is a lead generation and prospect intelligence platform. It discovers businesses, enriches them with contact and website details, scores them with AI and keeps them organised for your team." },
  { q: "Which data sources does Lead27 support?", a: "Google Maps, LinkedIn and IndiaMART. Multi-source access to LinkedIn and IndiaMART is part of the Scale plan." },
  { q: "How are contact details checked?", a: "Email checks cover syntax and domain MX records; phone checks cover number format. Lead27 shows the result on every record." },
  { q: "How does AI Lead Scoring work?", a: "AI Lead Scoring ranks every lead by data quality, business potential, website health and buying intent, so your team focuses on the prospects most likely to convert." },
  { q: "Where do searches run?", a: "Either on a worker PC, where searches are queued and nothing needs to stay open in your browser, or directly in your browser with the LeadGen extension installed." },
  { q: "Can I export my leads?", a: "Yes. Organise prospects in My Leads and export them to CSV, with role-based access across your team." },
  { q: "Is there a free plan?", a: "Yes. The Free plan includes 3 scrape queries, website enrichment, the lead dashboard with CSV export and 1 admin user. No credit card is required." },
];

function FinalCta({ onEnter }: { onEnter: Go }) {
  return (
    <section className="l7-sec">
      <div className="lpx-container">
        <Reveal className="l7-final">
          <div className="l7-final-glow" aria-hidden="true" />
          <span className="l7-kicker">Get Started</span>
          <h2 className="l7-h2">Your next customers are already listed. <span className="lpx-grad-text">Lead27 finds them.</span></h2>
          <p className="l7-lead">Create a free workspace, run your first searches and export your first list today.</p>
          <div className="l7-hero-actions l7-final-actions">
            <a className="l7-btn l7-btn-primary l7-btn-lg" href={SIGNUP_URL}>Get Started Free <Icon d={P.arrow} size={16} /></a>
            <button type="button" className="l7-btn l7-btn-ghost l7-btn-lg" onClick={() => onEnter("login")}>Sign In</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Lead27Page({ menu }: { menu: SiteMenu }) {
  const explore = () => document.getElementById("features")?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <LandingShell menu={menu} page="lead27">
      {({ onEnter, contact }) => (
        <div className="l7">
          <Hero onEnter={onEnter} explore={explore} />
          <About />
          <Features />
          <HowItWorks />
          <Integrations />
          <Screens />
          <Benefits />
          <div data-section="pricing" id="pricing">
            <Pricing onEnter={onEnter} onContact={contact} />
          </div>
          <div data-section="faq" id="faq">
            <Faq items={FAQ_ITEMS} kicker="FAQ" title="Questions About Lead27" />
          </div>
          <FinalCta onEnter={onEnter} />
          <PromoPopup onExplore={explore} />
        </div>
      )}
    </LandingShell>
  );
}
