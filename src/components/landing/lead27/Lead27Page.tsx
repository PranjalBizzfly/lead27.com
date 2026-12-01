"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { SiteMenu } from "@/content/menu";
import { Faq, LandingShell, MEDIA, Pricing, ProductStage, SIGNUP_URL, type Go } from "../Landing";
import { PromoPopup } from "./PromoPopup";
import { Lead27Footer } from "./Lead27Footer";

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

        <TiltDash reduced={!!reduced} />
      </div>
    </section>
  );
}

/* Hero dashboard: entrance + gentle pointer tilt + animated gradient border. */
function TiltDash({ reduced }: { reduced: boolean }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const reset = () => { rx.set(0); ry.set(0); };
  return (
    <motion.div
      className="l7-dash"
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: reduced ? 0 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.01 : 0.9, delay: 0.15, ease: EASE }}
    >
      <motion.div className="l7-dash-tilt" style={{ rotateX: srx, rotateY: sry }}>
        <div className="l7-dash-border" aria-hidden="true" />
        <div className="l7-dash-frame">
          <div className="l7-chrome"><i /><i /><i /><span>app.lead27.com · Search</span></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MEDIA.discovery} alt="Lead27 search screen: choose an industry, location and source to discover leads" width={1400} height={875} fetchPriority="high" />
          <div className="l7-scan" aria-hidden="true" />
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
    </motion.div>
  );
}

/* Real data sources, right under the hero. */
function SourceStrip() {
  const src = [
    { name: "Google Maps", logo: "/logos/google-maps.webp" },
    { name: "LinkedIn", logo: "/logos/linkedin.svg" },
    { name: "IndiaMART", logo: "/logos/indiamart.png", wide: true },
  ];
  return (
    <section className="l7-sources" aria-label="Lead sources">
      <div className="lpx-container l7-sources-in">
        <p>Find leads across</p>
        <ul>
          {src.map((x) => (
            <li key={x.name} data-wide={x.wide || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.logo} alt={x.wide ? x.name : ""} width={x.wide ? 110 : 26} height={26} />
              {!x.wide && <span>{x.name}</span>}
            </li>
          ))}
        </ul>
        <span className="l7-sources-note">+ website, review &amp; social enrichment</span>
      </div>
    </section>
  );
}

/* Manual prospecting vs. the Lead27 workflow (qualitative, from existing product claims). */
function Compare() {
  const rows = [
    ["Copy business listings into spreadsheets by hand", "Background workers collect results from Google Maps, LinkedIn and IndiaMART"],
    ["Check emails and phone numbers one by one", "Email syntax & MX and phone format checks on every record"],
    ["Guess which prospect to call first", "AI Lead Scoring ranks leads by quality, potential, website health and intent"],
    ["Research each website separately before pitching", "SEO & website reports surface issues you can pitch"],
    ["Separate spreadsheets on every laptop", "One shared My Leads list with role-based access and CSV export"],
  ];
  return (
    <section className="l7-sec" data-section="compare" id="compare">
      <div className="lpx-container">
        <Head kicker="Why Switch" title="Manual prospecting vs." accent="Lead27." />
        <Reveal className="l7-cmp">
          <div className="l7-cmp-head">
            <span>Without Lead27</span>
            <span><span className="l7-mark l7-mark-sm">L</span> With Lead27</span>
          </div>
          {rows.map(([a, b]) => (
            <div key={a} className="l7-cmp-row">
              <div className="l7-cmp-a"><span className="l7-x" aria-hidden="true">×</span><span><span className="sr-only">Without Lead27: </span>{a}</span></div>
              <div className="l7-cmp-b"><span className="l7-ok" aria-hidden="true"><Icon d={P.check} size={14} /></span><span><span className="sr-only">With Lead27: </span>{b}</span></div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* Key numbers, all taken from existing product facts (plans, sources, role modules, scoring signals). */
function FactBand() {
  const facts = [
    { n: "3", label: "Lead sources", sub: "Google Maps, LinkedIn, IndiaMART" },
    { n: "4", label: "AI scoring signals", sub: "Quality, potential, website health, intent" },
    { n: "7", label: "Team role modules", sub: "On the Growth plan" },
    { n: "₹0", label: "To get started", sub: "Free plan, no credit card" },
  ];
  return (
    <section className="l7-facts" aria-label="Lead27 at a glance">
      <div className="lpx-container">
        <div className="l7-facts-grid">
          {facts.map((x, i) => (
            <Reveal key={x.label} delay={i * 0.06} className="l7-fact">
              <span className="l7-fact-n lpx-grad-text">{x.n}</span>
              <span className="l7-fact-l">{x.label}</span>
              <span className="l7-fact-s">{x.sub}</span>
            </Reveal>
          ))}
        </div>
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

/* Bento features: the two biggest capabilities carry real product screenshots. */
const FEATURES: { icon: string; title: string; body: string; shot?: string; size: "wide" | "tall" | "std" }[] = [
  { icon: P.search, title: "Lead Discovery", body: "Turn an industry and location into a focused prospect list from Google Maps, LinkedIn and IndiaMART. Background workers handle the search.", shot: MEDIA.discovery, size: "wide" },
  { icon: P.spark, title: "Lead Enrichment", body: "Bring websites, reviews and social profiles into the same record as the contact details.", size: "std" },
  { icon: P.chart, title: "Business Intelligence", body: "AI Lead Scoring ranks leads by data quality, business potential, website health and buying intent. SEO and website reports surface issues you can pitch.", size: "std" },
  { icon: P.folder, title: "Lead Organization", body: "Keep every prospect in My Leads, a lead dashboard your team shares instead of separate spreadsheets.", shot: MEDIA.enrichment, size: "wide" },
  { icon: P.phone, title: "Contact Information", body: "Available emails and phone numbers on every record, with email syntax and domain MX checks and phone format checks.", size: "std" },
  { icon: P.mail, title: "Lead Management", body: "Prepare personalized drafts, follow-ups and email threads, give teammates role-based access and export to CSV whenever you need.", size: "std" },
];

function Features() {
  return (
    <section className="l7-sec l7-sec-alt" data-section="features" id="features">
      <div className="lpx-container">
        <Head kicker="Core Features" title="Everything between a search and a" accent="qualified lead." />
        <div className="l7-bento">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06} className={`l7-card l7-feature l7-bento-${f.size}`}>
              <div className="l7-bento-copy">
                <span className="l7-card-ico"><Icon d={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
              {f.shot && (
                <div className="l7-bento-shot" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.shot} alt="" width={1400} height={875} loading="lazy" />
                </div>
              )}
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
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="l7-sec" data-section="workflow" id="how-it-works">
      <div className="lpx-container">
        <Head kicker="How It Works" title="Discover → Enrich → Organize →" accent="Manage." lead="Four steps, one workspace. Each step feeds the next automatically." />
        <ol className="l7-steps" ref={ref}>
          <li className="l7-steps-track" aria-hidden="true"><motion.span style={{ scaleX: fill }} /></li>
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

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* Inline call-to-action band placed between sections. */
function CtaStrip({ title, body, primary, secondary }: { title: string; body: string; primary: { label: string; onClick: () => void }; secondary?: { label: string; onClick: () => void } }) {
  return (
    <div className="lpx-container">
      <Reveal className="l7-strip">
        <div className="l7-strip-copy">
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
        <div className="l7-strip-actions">
          <button type="button" className="l7-btn l7-btn-primary" onClick={primary.onClick}>{primary.label} <Icon d={P.arrow} size={15} /></button>
          {secondary && <button type="button" className="l7-btn l7-btn-ghost" onClick={secondary.onClick}>{secondary.label}</button>}
        </div>
      </Reveal>
    </div>
  );
}

/* Sticky bar that slides in once the hero is out of view and hides again near the final CTA/footer. */
function StickyCta({ onEnter }: { onEnter: Go }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="l7-sticky" data-show={show} aria-hidden={!show}>
      <span className="l7-sticky-text"><span className="l7-dot" /> Start finding leads on the Free plan</span>
      <div className="l7-sticky-actions">
        <button type="button" className="l7-btn l7-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId("pricing")}>Pricing</button>
        <button type="button" className="l7-btn l7-btn-primary" tabIndex={show ? 0 : -1} onClick={() => onEnter("apply")}>Get Started Free</button>
      </div>
    </div>
  );
}

export function Lead27Page({ menu }: { menu: SiteMenu }) {
  const explore = () => scrollToId("features");
  return (
    <LandingShell menu={menu} page="lead27" footer={() => <Lead27Footer />}>
      {({ onEnter, contact }) => (
        <div className="l7">
          <Hero onEnter={onEnter} explore={explore} />
          <SourceStrip />
          <FactBand />
          <About />
          <Features />
          <CtaStrip
            title="Ready to build your first lead list?"
            body="Run 3 scrape queries free, with website enrichment and CSV export included."
            primary={{ label: "Start Free", onClick: () => onEnter("apply") }}
            secondary={{ label: "See How It Works", onClick: () => scrollToId("how-it-works") }}
          />
          <HowItWorks />
          <div className="l7-demo" data-section="demo"><ProductStage src={MEDIA.video} poster={MEDIA.poster} /></div>
          <Integrations />
          <CtaStrip
            title="Prospect on Google Maps, LinkedIn and IndiaMART"
            body="Bring every source into one organised lead list your whole team can use."
            primary={{ label: "Create Free Workspace", onClick: () => onEnter("apply") }}
            secondary={{ label: "View Pricing", onClick: () => scrollToId("pricing") }}
          />
          <Screens />
          <Benefits />
          <Compare />
          <CtaStrip
            title="Spend less time researching, more time selling"
            body="Let Lead27 discover, enrich and score prospects while your team talks to customers."
            primary={{ label: "Get Started Free", onClick: () => onEnter("apply") }}
            secondary={{ label: "Talk To Our Team", onClick: contact }}
          />
          <div data-section="pricing" id="pricing">
            <Pricing onEnter={onEnter} onContact={contact} />
          </div>
          <div data-section="faq" id="faq">
            <Faq items={FAQ_ITEMS} kicker="FAQ" title="Questions About Lead27" />
          </div>
          <CtaStrip
            title="Still have questions?"
            body="Tell us what you sell and where you prospect, and the team will help you set up."
            primary={{ label: "Contact Us", onClick: contact }}
            secondary={{ label: "Sign In", onClick: () => onEnter("login") }}
          />
          <FinalCta onEnter={onEnter} />
          <StickyCta onEnter={onEnter} />
          <PromoPopup onExplore={explore} />
        </div>
      )}
    </LandingShell>
  );
}
