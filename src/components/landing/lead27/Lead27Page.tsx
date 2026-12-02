"use client";

import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { SiteMenu } from "@/content/menu";
import { Faq, LandingShell, MEDIA, Pricing, SIGNUP_URL, type Go } from "../Landing";
import { PromoPopup } from "./PromoPopup";
import { Lead27Footer } from "./Lead27Footer";
import { Scene } from "./three/SceneHost";
import { Dash } from "./Dashboards";

/* /lead27: "The Lead Intelligence Universe". Every capability, source, plan and price comes from the existing
   site content (Landing.tsx PLANS / FAQS / FEATURES and the product pages). Nothing here is invented:
   dashboards that are not real screenshots are labelled as illustrations and carry no numbers. */

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: reduced ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: EASE }}>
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
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  layers: "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3",
  browser: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  seo: "M3 12l4-4 4 4 5-6 5 6M3 20h18",
  factory: "M3 21V9l6 4V9l6 4V5h6v16z",
  rocket: "M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6 0 7 0 0 1 1 4 0 7l-6 6-5-5zM9 14l-3-1 2-4M15 8.5h.01",
  briefcase: "M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

/* Click (or Enter) opens the full-resolution screenshot so small dashboard text is always readable. Esc / click closes. */
const kindOf = (src: string) => (src === MEDIA.discovery ? "search" : src === MEDIA.outreach ? "outreach" : "leads") as "search" | "leads" | "outreach";

function Zoom({ alt, big, children }: { alt: string; big: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [open]);
  return (
    <>
      <div role="button" tabIndex={0} className="l3-zoom" aria-label={`Enlarge: ${alt}`} onClick={() => setOpen(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}>
        {children}
        <span className="l3-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open &&
        createPortal(
          <div className="l3-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
            <button type="button" className="l3-lightbox-x" aria-label="Close">×</button>
            <div className="l3-lightbox-dash" onClick={(e) => e.stopPropagation()}>{big}</div>
          </div>,
          document.body,
        )}
    </>
  );
}

type Api = { onEnter: Go; go: (url: string) => void; contact: () => void };

function Btn({ children, onClick, kind = "primary", lg = false }: { children: ReactNode; onClick: () => void; kind?: "primary" | "ghost"; lg?: boolean }) {
  return (
    <button type="button" className={`l7-btn l7-btn-${kind}${lg ? " l7-btn-lg" : ""} l3-btn`} onClick={onClick}>
      {children}
      {kind === "primary" && <Icon d={P.arrow} size={16} />}
    </button>
  );
}

/* Word-by-word masked headline reveal (plays once when scrolled into view). Screen readers get the plain sentence. */
function Words({ text, accent, delay = 0 }: { text: string; accent?: string; delay?: number }) {
  const reduced = useReducedMotion();
  // Observe the whole heading, not the words: the words sit inside an overflow:hidden mask and would never intersect while hidden.
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.2 });
  const words = [...text.split(" ").map((w) => ({ w, a: false })), ...(accent ? accent.split(" ").map((w) => ({ w, a: true })) : [])].filter((x) => x.w);
  return (
    <span ref={ref}>
      <span className="sr-only">{[text, accent].filter(Boolean).join(" ")}</span>
      {words.map((x, i) => (
        <span key={i} aria-hidden="true">
          <span className="l3-w">
            <motion.span className={x.a ? "l3-accent" : undefined} style={{ display: "inline-block" }} initial={false} animate={shown || reduced ? { y: 0, opacity: 1 } : { y: "115%", opacity: 0 }} transition={{ duration: reduced ? 0.01 : 0.75, delay: reduced ? 0 : delay + i * 0.07, ease: EASE }}>
              {x.w}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

function Head({ kicker, title, accent, lead, center = false }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`l3-head${center ? " l3-head-c" : ""}`}>
      <span className="l3-kicker"><i />{kicker}</span>
      <h2 className="l3-h2"><Words text={title} accent={accent} /></h2>
      {lead && <p className="l3-lead">{lead}</p>}
    </Reveal>
  );
}

/* ================================================================ 1. HERO */

function Hero({ api }: { api: Api }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    ref.current.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  return (
    <section className="l3-hero" data-section="home" id="top" ref={ref} onPointerMove={onMove}>
      <Scene kind="globe" className="l3-hero-scene" shiftDesktop={0.95} distance={4.5} />
      <div className="l3-hero-shade" aria-hidden="true" />
      <div className="lpx-container l3-hero-in">
        <div className="l3-hero-copy">
          <Reveal><span className="l3-badge"><span className="l7-dot" /> LEAD27 · The Lead Intelligence Universe</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="l3-h1"><Words text="Turn Every Market Into Your" accent="Next Opportunity." delay={0.2} /></h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="l3-hero-lead">
              Lead27 is a lead generation and prospect intelligence platform. It discovers businesses from Google Maps, LinkedIn and IndiaMART, enriches
              them with contact checks, websites and social profiles, scores them with AI and keeps your whole team in one organised lead list.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="l3-actions">
            <Btn lg onClick={() => api.onEnter("apply")}>Start Free</Btn>
            <Btn lg kind="ghost" onClick={() => scrollToId("showcase")}>Explore the Platform</Btn>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="l3-ticks">
              <li><Icon d={P.check} size={15} /> Free plan available</li>
              <li><Icon d={P.check} size={15} /> No credit card required</li>
              <li><Icon d={P.check} size={15} /> CSV export</li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* floating holographic panels (illustrative; no figures) */}
      <div className="l3-holo l3-holo-a" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/google-maps.webp" alt="" width={22} height={22} />
        <span><b>Lead discovered</b><small>Address · phone · website</small></span>
      </div>
      <div className="l3-holo l3-holo-b" aria-hidden="true">
        <b>AI Lead Scoring</b>
        {["Data quality", "Business potential", "Website health", "Buying intent"].map((s, i) => (
          <span key={s} className="l3-bar"><em>{s}</em><i style={{ ["--w" as string]: `${[82, 64, 74, 56][i]}%`, animationDelay: `${i * 0.25}s` }} /></span>
        ))}
      </div>
      <div className="l3-holo l3-holo-c" aria-hidden="true">
        <span className="l3-holo-ok"><Icon d={P.check} size={14} /></span>
        <span><b>Contact checks</b><small>Email syntax &amp; MX · phone format</small></span>
      </div>
      <button type="button" className="l3-scrollcue" onClick={() => scrollToId("discover")} aria-label="Scroll to lead discovery"><i /></button>
    </section>
  );
}

/* ---- slim ticker under the hero: real sources + real facts */
function Ticker() {
  const items = ["Google Maps", "LinkedIn", "IndiaMART", "AI Lead Scoring", "Email syntax & MX checks", "Phone format checks", "Worker PC", "My Leads", "CSV export", "Role-based access", "Per-org API keys"];
  return (
    <div className="l3-ticker" aria-label="Lead27 capabilities">
      <div className="l3-ticker-track">
        {[...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length}>{t}</span>)}
      </div>
    </div>
  );
}

/* ====================================================== 2. LEAD DISCOVERY */

const SOURCES = ["Google Maps", "LinkedIn", "IndiaMART"] as const;

function Discovery({ api }: { api: Api }) {
  const focus = useRef(0);
  const discover = useRef(0);
  const [phase, setPhase] = useState<"idle" | "zoom" | "scan" | "done">("idle");
  const [rows, setRows] = useState(0);
  const [source, setSource] = useState<(typeof SOURCES)[number]>("Google Maps");
  const timers = useRef<number[]>([]);
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.45 });

  const clear = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    cancelAnimationFrame(raf.current);
  }, []);
  useEffect(() => clear, [clear]);

  const run = useCallback(() => {
    clear();
    discover.current = 0;
    setRows(0);
    setPhase("zoom");
    focus.current = 1;
    timers.current.push(
      window.setTimeout(() => {
        setPhase("scan");
        const t0 = performance.now();
        const step = (n: number) => {
          const k = Math.min(1, (n - t0) / 1800);
          discover.current = k;
          if (k < 1) raf.current = requestAnimationFrame(step);
          else {
            setPhase("done");
            let i = 0;
            const iv = window.setInterval(() => {
              i += 1;
              setRows(i);
              if (i >= 6) clearInterval(iv);
            }, 240);
            timers.current.push(iv);
          }
        };
        raf.current = requestAnimationFrame(step);
      }, 1900),
    );
  }, [clear]);
  const reset = () => {
    clear();
    focus.current = 0;
    discover.current = 0;
    setPhase("idle");
    setRows(0);
  };
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(run, 500);
    return () => clearTimeout(t);
  }, [seen, run]);

  const stepOf = { idle: 0, zoom: 1, scan: 2, done: 3 }[phase];
  const LABELS = ["Choose", "Locate", "Discover", "Results"];
  return (
    <section className="l3-sec l3-discover" data-section="discover" id="discover" ref={box}>
      <span id="about" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Head kicker="Interactive lead discovery" title="Pick an industry and a city." accent="Watch the market open up." lead="This is how a Lead27 search works: choose who you want to reach, and background workers collect matching businesses and bring them into your lead list." />
        <div className="l3-disc-grid">
          <Reveal className="l3-disc-globe">
            <Scene kind="globe" focus={focus} discover={discover} speed={0.05} className="l3-disc-scene">
              <div className={`l3-pin${phase === "idle" ? "" : " is-on"}`} aria-hidden="true"><i /><span>Mumbai · Real Estate</span></div>
            </Scene>
            <ol className="l3-steps-row" aria-label="Discovery progress">
              {LABELS.map((l, i) => <li key={l} data-on={i <= stepOf}><i />{l}</li>)}
            </ol>
          </Reveal>

          <div className="l3-disc-ui">
            <Reveal className="l3-panel">
              <div className="l3-field"><span>Industry</span><b>Real Estate</b></div>
              <div className="l3-field"><span>Location</span><b>Mumbai</b></div>
              <div className="l3-field l3-field-src">
                <span>Source</span>
                <div role="radiogroup" aria-label="Lead source">
                  {SOURCES.map((s) => (
                    <button key={s} type="button" role="radio" aria-checked={source === s} onClick={() => setSource(s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="l3-panel-actions">
                <Btn onClick={run}>{phase === "idle" ? "Run discovery" : "Run again"}</Btn>
                {phase !== "idle" && <button type="button" className="l3-link" onClick={reset}>Reset</button>}
              </div>
            </Reveal>

            <div className="l3-results" aria-live="polite">
              <div className="l3-results-head">
                <span><Icon d={P.folder} size={16} /> My Leads</span>
                <small>{phase === "scan" ? "Workers collecting results…" : phase === "done" ? "Results added to your lead list" : "Waiting for a search"}</small>
              </div>
              <ul>
                {Array.from({ length: 6 }, (_, i) => (
                  <li key={i} data-on={i < rows}>
                    <span className="l3-av"><Icon d={P.pin} size={16} /></span>
                    <span className="l3-row-main"><b>Real estate business</b><small>Mumbai · {source}</small></span>
                    <span className="l3-chip">Phone</span><span className="l3-chip">Website</span>
                    <span className="l3-chip l3-chip-ok"><Icon d={P.check} size={12} /> Checked</span>
                  </li>
                ))}
              </ul>
              <p className="l3-note">Illustrative layout. Real results come from live {source === "Google Maps" ? "Google Maps" : source} data when you run a search.</p>
            </div>
            <div className="l3-cta-row"><Btn onClick={() => api.onEnter("apply")}>Discover Your First Leads</Btn></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================= 3. INTELLIGENCE ENGINE */

const STAGES = [
  { key: "discovery", icon: P.search, name: "Lead Discovery", body: "Choose an industry, a location and a source. Background workers collect matching businesses from Google Maps, LinkedIn and IndiaMART.", view: { shot: MEDIA.discovery, alt: "Lead27 search screen" } },
  { key: "enrichment", icon: P.spark, name: "Contact Enrichment", body: "Websites, reviews and social profiles join the contact details. Email syntax and domain MX checks and phone format checks run on every record.", view: { rows: [["Email", "Syntax check · Domain MX check"], ["Phone", "Format check"], ["Website & social", "Linked to the same record"]] as [string, string][] } },
  { key: "scoring", icon: P.chart, name: "AI Lead Scoring", body: "AI Lead Scoring ranks every lead by data quality, business potential, website health and buying intent, so you reach out to the best prospects first.", view: { bars: ["Data quality", "Business potential", "Website health", "Buying intent"] } },
  { key: "organize", icon: P.folder, name: "Lead Organization", body: "Every prospect lands in My Leads, a lead dashboard your team shares instead of separate spreadsheets, with role-based access and CSV export.", view: { shot: MEDIA.enrichment, alt: "Lead27 My Leads dashboard" } },
] as const;

function StageView({ v }: { v: (typeof STAGES)[number]["view"] }) {
  if ("shot" in v)
    return (
      <div className="l3-frame">
        <div className="l7-chrome"><i /><i /><i /><span>Lead27</span></div>
        <Zoom alt={v.alt} big={<Dash kind={kindOf(v.shot)} />}>
          <Dash kind={kindOf(v.shot)} />
        </Zoom>
      </div>
    );
  if ("rows" in v)
    return (
      <div className="l3-mini">
        {v.rows.map(([k, t]) => <div key={k}><span className="l3-ok"><Icon d={P.check} size={13} /></span><b>{k}</b><small>{t}</small></div>)}
        <p className="l3-note">Illustrative layout of the checks Lead27 runs.</p>
      </div>
    );
  return (
    <div className="l3-mini">
      {v.bars.map((b, i) => <span key={b} className="l3-bar l3-bar-lg"><em>{b}</em><i style={{ ["--w" as string]: `${[84, 66, 76, 58][i]}%` }} /></span>)}
      <p className="l3-note">Illustrative layout. Lead27 scores each lead on these four signals.</p>
    </div>
  );
}

function Engine({ openFeature }: { openFeature: (k: string) => void }) {
  const stage = useRef(0);
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const i = Number((e.target as HTMLElement).dataset.i);
          stage.current = i;
          setCur(i);
        }
      }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="l3-sec l3-engine" data-section="engine" id="engine">
      <div className="lpx-container">
        <Head kicker="The intelligence engine" title="From raw listings to" accent="ranked, ready leads." lead="Every search flows through four stages. Scroll to watch the engine change as your data moves through it." />
        <div className="l3-engine-grid">
          <div className="l3-engine-sticky">
            <Scene kind="core" stage={stage} className="l3-engine-scene" />
            <ol className="l3-rail" aria-label="Engine stages">
              {STAGES.map((s, i) => <li key={s.key} data-on={i === cur}><i />{s.name}</li>)}
            </ol>
          </div>
          <div className="l3-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.key} data-i={i} ref={(el) => { arts.current[i] = el; }} className="l3-stage" data-on={i === cur}>
                <span className="l3-stage-n">0{i + 1}</span>
                <h3><Icon d={s.icon} size={22} /> {s.name}</h3>
                <p>{s.body}</p>
                <StageView v={s.view} />
              </article>
            ))}
            <div className="l3-cta-row">
              <Btn onClick={() => openFeature("scoring")}>Explore AI Scoring</Btn>
              <Btn kind="ghost" onClick={() => scrollToId("how-it-works")}>See How Lead Intelligence Works</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 4. COMPLETE SOFTWARE SHOWCASE */

type View = { shot: string } | { rows: [string, string][] } | { bars: string[] } | { flow: string[] };
const TABS: { key: string; label: string; icon: string; title: string; body: string; note?: string; view: View }[] = [
  { key: "maps", label: "Google Maps", icon: P.pin, title: "Google Maps lead discovery", body: "Local businesses with address, phone and website, found by industry and location.", view: { shot: MEDIA.discovery } },
  { key: "linkedin", label: "LinkedIn", icon: P.briefcase, title: "LinkedIn lead discovery", body: "Companies and decision-makers for B2B outreach, alongside your local results.", note: "Multi-source access to LinkedIn and IndiaMART is part of the Scale plan.", view: { rows: [["Source", "LinkedIn"], ["Finds", "Companies and decision-makers"], ["Best for", "B2B outreach"]] } },
  { key: "indiamart", label: "IndiaMART", icon: P.factory, title: "IndiaMART lead discovery", body: "Manufacturers, traders and industrial suppliers listed on IndiaMART.", note: "Multi-source access to LinkedIn and IndiaMART is part of the Scale plan.", view: { rows: [["Source", "IndiaMART"], ["Finds", "Manufacturers, traders, industrial suppliers"], ["Best for", "Supplier and trade prospecting"]] } },
  { key: "leads", label: "My Leads", icon: P.folder, title: "My Leads dashboard", body: "Every prospect in one lead dashboard your team shares, with contact checks, websites and AI scores side by side, ready to filter and export.", view: { shot: MEDIA.enrichment } },
  { key: "scoring", label: "AI Scoring", icon: P.spark, title: "AI lead scoring", body: "Ranks every lead by data quality, business potential, website health and buying intent.", note: "AI lead scoring & outreach are included from the Growth plan.", view: { bars: ["Data quality", "Business potential", "Website health", "Buying intent"] } },
  { key: "contacts", label: "Contacts", icon: P.phone, title: "Contact information & verification", body: "Available emails and phone numbers on every record, with email syntax and domain MX checks and phone format checks.", view: { rows: [["Email", "Syntax check · Domain MX check"], ["Phone", "Format check"], ["Result", "Shown on every record"]] } },
  { key: "seo", label: "Website & SEO", icon: P.seo, title: "Website & SEO intelligence", body: "Websites, reviews and social profiles join each record. SEO and website-build reports surface issues you can pitch.", note: "Website enrichment is on the Free plan; SEO & website-build reports are on Growth.", view: { rows: [["Website enrichment", "Free plan"], ["Reviews & social profiles", "On the same record"], ["SEO & website-build reports", "Growth plan"]] } },
  { key: "outreach", label: "Outreach", icon: P.mail, title: "Outreach & email drafts", body: "Prepare personalized drafts, follow-ups and email threads for the leads you choose.", view: { shot: MEDIA.outreach } },
  { key: "worker", label: "Worker PC", icon: P.server, title: "Worker PC", body: "Queue searches for your worker machines. Nothing needs to stay open in your browser. You can also run a quick search in your browser with the LeadGen extension.", view: { flow: ["Search queued", "Worker PC runs it", "Leads land in My Leads"] } },
  { key: "team", label: "Team", icon: P.users, title: "Organization & team management", body: "Give teammates role-based access to one shared lead list instead of spreadsheets on every laptop.", note: "Growth includes the full team and 7 role modules; Free includes 1 admin user.", view: { rows: [["Shared list", "My Leads"], ["Access", "Role-based"], ["Growth plan", "Full team & 7 role modules"]] } },
  { key: "api", label: "API Keys", icon: P.key, title: "API keys & integrations", body: "Connect Lead27 to your own tools with organisation-level API keys.", note: "Per-org API keys are on the Growth plan and above.", view: { rows: [["Scope", "Per organisation"], ["Key", "••••••••••••••••"], ["Available", "Growth plan and above"]] } },
  { key: "csv", label: "CSV Export", icon: P.download, title: "CSV export", body: "Take your lead list into any CRM or spreadsheet with a CSV export from My Leads.", view: { flow: ["My Leads", "Export to CSV", "Your CRM or spreadsheet"] } },
];

function TabView({ t }: { t: (typeof TABS)[number] }) {
  const v = t.view;
  return (
    <div className="l3-frame l3-frame-lg">
      <div className="l7-chrome"><i /><i /><i /><span>Lead27 · {t.label}</span></div>
      {"shot" in v ? (
        <Zoom alt={`Lead27 ${t.label} screen`} big={<Dash kind={kindOf(v.shot)} />}>
          <Dash kind={kindOf(v.shot)} />
        </Zoom>
      ) : (
        <div className="l3-ill">
          <div className="l3-ill-head"><span className="l3-card-ico"><Icon d={t.icon} /></span><b>{t.title}</b></div>
          {"rows" in v && v.rows.map(([k, x]) => <div key={k} className="l3-ill-row"><small>{k}</small><b>{x}</b></div>)}
          {"bars" in v && v.bars.map((b, i) => <span key={b} className="l3-bar l3-bar-lg"><em>{b}</em><i style={{ ["--w" as string]: `${[84, 66, 76, 58][i]}%` }} /></span>)}
          {"flow" in v && (
            <div className="l3-flow">
              {v.flow.map((f, i) => <span key={f}><b>{f}</b>{i < v.flow.length - 1 && <Icon d={P.arrow} size={16} />}</span>)}
            </div>
          )}
          <p className="l3-note">Illustrative layout built from Lead27&apos;s documented features.</p>
        </div>
      )}
    </div>
  );
}

function Showcase({ api, tab, setTab }: { api: Api; tab: string; setTab: (k: string) => void }) {
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const tilt = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    tilt.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`l3-tab-${k}`)?.focus();
  };
  return (
    <section className="l3-sec l3-showcase" data-section="features" id="showcase">
      <span id="features" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Head kicker="The complete software" title="Every part of Lead27," accent="one click away." lead="Pick a capability and the dashboard changes with it. Screens marked as screenshots are the real product; the rest are illustrations of documented features." />
        <div className="l3-show-grid">
          <div className="l3-tabs" role="tablist" aria-label="Lead27 features" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => (
              <button key={x.key} id={`l3-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="l3-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>
                <Icon d={x.icon} size={17} /><span>{x.label}</span>
              </button>
            ))}
          </div>
          <div className="l3-show-stage" id="l3-tabpanel" role="tabpanel" aria-labelledby={`l3-tab-${t.key}`} ref={tilt} onPointerMove={onMove} onPointerLeave={() => { tilt.current?.style.setProperty("--ry", "0deg"); tilt.current?.style.setProperty("--rx", "0deg"); }}>
            <div className="l3-show-glow" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div key={t.key} className="l3-show-card" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <TabView t={t} />
                <div className="l3-show-copy">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                  {t.note && <small>{t.note}</small>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="l3-cta-row l3-cta-c">
          <Btn onClick={() => api.onEnter("apply")}>Try Lead27</Btn>
          <Btn kind="ghost" onClick={() => api.go("/product/features")}>Explore All Features</Btn>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 5. INTEGRATION ECOSYSTEM */

const HUB = [
  { name: "Google Maps", logo: "/logos/google-maps.webp", tag: "Source", body: "Local businesses with address, phone and website, found by industry and location." },
  { name: "LinkedIn", logo: "/logos/linkedin.svg", tag: "Source", body: "Companies and decision-makers for B2B outreach alongside your local results." },
  { name: "IndiaMART", logo: "/logos/indiamart.png", tag: "Source", body: "Manufacturers, traders and industrial suppliers listed on IndiaMART." },
  { name: "Browser Extension", icon: P.browser, tag: "Run mode", body: "Run a quick search directly in your browser once the LeadGen extension is installed and enabled." },
  { name: "Worker PC", icon: P.server, tag: "Run mode", body: "Queue searches for your worker machines. Nothing needs to stay open in your browser." },
  { name: "Org API Keys", icon: P.key, tag: "Connect", body: "Connect Lead27 to your own tools with organisation-level API keys (Growth plan and above)." },
];

function Integrations({ api }: { api: Api }) {
  const labels = useRef<(HTMLElement | null)[]>([]);
  return (
    <section className="l3-sec l3-integ" data-section="integrations" id="integrations">
      <div className="lpx-container">
        <Head kicker="Integration ecosystem" title="One hub for every" accent="source and run mode." lead="Lead27 collects from the platforms below, runs where it suits you and hands the results to your own tools." />
      </div>
      <Scene kind="hub" labels={labels} className="l3-hub-scene">
        <div className="l3-hub-labels" aria-hidden="true">
          {HUB.map((h, i) => (
            <span key={h.name} className="l3-hub-label" ref={(el) => { labels.current[i] = el; }}>
              {"logo" in h ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={h.logo} alt="" width={18} height={18} />
              ) : (
                <Icon d={h.icon!} size={15} />
              )}
              {h.name}
            </span>
          ))}
        </div>
        <div className="l3-hub-core" aria-hidden="true">LEAD27</div>
      </Scene>
      <div className="lpx-container">
        <ul className="l3-hub-list">
          {HUB.map((h) => (
            <li key={h.name}>
              <span className="l3-hub-ico">
                {"logo" in h ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={h.logo} alt="" width={26} height={26} />
                ) : (
                  <Icon d={h.icon!} size={20} />
                )}
              </span>
              <div><b>{h.name}</b> <em>{h.tag}</em><p>{h.body}</p></div>
            </li>
          ))}
        </ul>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={() => api.go("/product/features")}>Explore Integrations</Btn></div>
      </div>
    </section>
  );
}

/* ============================================== 6. HOW LEAD27 WORKS (pinned) */

const FLOW = [
  { n: "Discover", icon: P.search, body: "Pick an industry, a location and a source. Lead27 collects matching businesses for you.", shot: MEDIA.discovery },
  { n: "Enrich", icon: P.spark, body: "Contact checks, websites, reviews and social profiles are added to the lead, and AI scores it.", shot: MEDIA.enrichment },
  { n: "Organize", icon: P.folder, body: "Results land in My Leads, ranked and ready to filter, shared with your team by role.", shot: MEDIA.enrichment },
  { n: "Manage", icon: P.mail, body: "Draft personalized outreach, follow up in email threads and export to CSV.", shot: MEDIA.outreach },
];

function HowItWorks({ api }: { api: Api }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [s, setS] = useState(0);
  useMotionValueEvent(p, "change", (v) => setS(v < 0.26 ? 0 : v < 0.51 ? 1 : v < 0.76 ? 2 : 3));
  const x = useTransform(p, [0, 0.2, 0.3, 0.46, 0.55, 0.71, 0.8, 1], [-225, -225, -75, -75, 75, 75, 225, 225]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const hue = useTransform(p, [0, 0.33, 0.66, 1], ["rgb(40 90 220 / .22)", "rgb(34 211 238 / .16)", "rgb(139 123 255 / .22)", "rgb(110 231 183 / .16)"]);
  const f = FLOW[s];
  return (
    <section className="l3-how" data-section="workflow" id="how-it-works" ref={ref}>
      <div className="l3-how-pin">
        <motion.div className="l3-how-bg" style={{ background: hue }} aria-hidden="true" />
        <span className="l3-how-ghost" aria-hidden="true">{f.n}</span>
        <div className="lpx-container l3-how-in">
          <div className="l3-how-copy">
            <span className="l3-kicker"><i />How Lead27 works</span>
            <h2 className="l3-h2"><Words text="One lead." accent="Four stages." /></h2>
            <ol className="l3-how-list">
              {FLOW.map((x, i) => (
                <li key={x.n} data-on={i === s} data-done={i < s}><span><Icon d={x.icon} size={16} /></span><b>{x.n}</b></li>
              ))}
            </ol>
            <AnimatePresence mode="wait">
              <motion.p key={s} className="l3-how-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>{f.body}</motion.p>
            </AnimatePresence>
            <div className="l3-cta-row"><Btn onClick={() => api.onEnter("apply")}>Create Your Free Workspace</Btn></div>
          </div>
          <div className="l3-how-visual">
            <div className="l3-track-wrap" aria-hidden="true">
              <div className="l3-track">
                {FLOW.map((_, i) => <span key={i} className="l3-plat" data-on={i <= s} style={{ transform: `translate3d(${i * 150 - 225}px,0,0)` }}><i /></span>)}
                <span className="l3-beam" />
                <motion.div className="l3-leadcard" style={{ x }}>
                  <span className="l3-av"><Icon d={P.pin} size={15} /></span>
                  <span><b>Lead</b><small>{f.n}</small></span>
                </motion.div>
              </div>
            </div>
            <div className="l3-frame l3-how-shot">
              <div className="l7-chrome"><i /><i /><i /><span>Lead27 · {f.n}</span></div>
              <AnimatePresence mode="wait">
                <motion.div key={f.shot + s} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Zoom alt={`Lead27 ${f.n} stage`} big={<Dash kind={kindOf(f.shot)} />}>
                    <Dash kind={kindOf(f.shot)} />
                  </Zoom>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="l3-prog"><motion.i style={{ width: bar }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================== 7. BEFORE vs AFTER */

const BEFORE = ["Manual research, one listing at a time", "Scattered spreadsheets on every laptop", "Disconnected contact and website information", "The same repetitive workflow, every search"];
const AFTER = ["Organized lead discovery from three sources", "Centralized information in My Leads", "Intelligent lead insights with AI scoring", "A structured, repeatable workflow"];

function Compare({ api }: { api: Api }) {
  const [pos, setPos] = useState(92);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      const r = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const t0 = performance.now() + 250;
    const step = (n: number) => {
      const k = Math.min(1, Math.max(0, (n - t0) / 1400));
      setPos(92 - 42 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);
  const set = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <section className="l3-sec l3-compare" data-section="compare" id="compare">
      <div className="lpx-container">
        <Head center kicker="Before vs after" title="Manual prospecting" accent="vs. Lead27." lead="Drag the handle to move from scattered research to one organised workflow." />
        <Reveal>
          <div className="l3-split" ref={box} onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
            <div className="l3-side l3-after">
              <span className="l3-side-tag"><span className="l7-mark l7-mark-sm">L</span> With Lead27</span>
              <ul>{AFTER.map((a, i) => <li key={a}><span className="l3-ok"><Icon d={P.check} size={13} /></span>{a}<i style={{ ["--d" as string]: `${i * 0.12}s` }} /></li>)}</ul>
              <div className="l3-tidy" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} style={{ ["--i" as string]: i }}><Icon d={P.pin} size={14} /><b /><em /></span>)}</div>
            </div>
            <div className="l3-side l3-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <span className="l3-side-tag">Without Lead27</span>
              <ul>{BEFORE.map((b) => <li key={b}><span className="l3-x">×</span>{b}</li>)}</ul>
              <div className="l3-mess" aria-hidden="true">{["Leads.xlsx", "Copy of Leads (2)", "contacts_final_v3", "numbers?"].map((n, i) => <span key={n} style={{ ["--i" as string]: i }}>{n}</span>)}</div>
            </div>
            <div className="l3-handle" role="slider" tabIndex={0} aria-label="Compare without and with Lead27" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 6)); if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 6)); }}>
              <span><Icon d="M9 6l-6 6 6 6M15 6l6 6-6 6" size={16} /></span>
            </div>
          </div>
        </Reveal>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={() => api.onEnter("apply")}>Stop Researching Manually</Btn></div>
      </div>
    </section>
  );
}

/* =================================================== 8. WHO CAN USE LEAD27 */

const AUDIENCE = [
  { icon: P.target, name: "Sales teams", body: "Build prospect lists by industry and location, then let AI Lead Scoring show who to contact first.", big: true },
  { icon: P.seo, name: "Marketing agencies", body: "Prospect local businesses and use SEO and website reports to find issues worth pitching." },
  { icon: P.rocket, name: "Business founders", body: "Find your first customers on the Free plan: 3 scrape queries, website enrichment and CSV export." },
  { icon: P.briefcase, name: "B2B prospecting teams", body: "Reach companies and decision-makers from LinkedIn and keep one shared My Leads list with role-based access." },
  { icon: P.factory, name: "Suppliers & manufacturers", body: "Find manufacturers, traders and industrial suppliers through IndiaMART, alongside Google Maps results.", big: true },
];

function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 14}deg`);
    el.current.style.setProperty("--rx", `${-y * 14}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => ["--rx", "--ry"].forEach((k) => el.current?.style.setProperty(k, "0deg"));
  return <div ref={el} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

function Audience({ api }: { api: Api }) {
  return (
    <section className="l3-sec l3-aud" data-section="audience" id="audience">
      <div className="lpx-container">
        <Head kicker="Who can use Lead27" title="Built for teams that" accent="prospect for a living." />
        <div className="l3-aud-grid">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className={`l3-aud-cell${a.big ? " is-big" : ""}`}>
              <Tilt className="l3-aud-card">
                <span className="l3-aud-no">0{i + 1}</span>
                <span className="l3-aud-ico"><Icon d={a.icon} size={26} /></span>
                <h3>{a.name}</h3>
                <p>{a.body}</p>
                <span className="l3-aud-glow" aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={api.contact}>Find Your Use Case</Btn></div>
      </div>
    </section>
  );
}

/* ============================================================== 10. FAQ */

const FAQ_ITEMS = [
  { q: "What is Lead27?", a: "Lead27 is a lead generation and prospect intelligence platform. It discovers businesses, enriches them with contact and website details, scores them with AI and keeps them organised for your team." },
  { q: "How does lead discovery work?", a: "You choose an industry, a location and a source. Background workers collect matching businesses and the results land in your My Leads dashboard." },
  { q: "Which data sources does Lead27 support?", a: "Google Maps, LinkedIn and IndiaMART. Multi-source access to LinkedIn and IndiaMART is part of the Scale plan." },
  { q: "How are contact details checked?", a: "Email checks cover syntax and domain MX records; phone checks cover number format. Lead27 shows the result on every record." },
  { q: "How does AI Lead Scoring work?", a: "AI Lead Scoring ranks every lead by data quality, business potential, website health and buying intent, so your team focuses on the prospects most likely to convert. AI lead scoring and outreach are included from the Growth plan." },
  { q: "Where do searches run?", a: "Either on a worker PC, where searches are queued and nothing needs to stay open in your browser, or directly in your browser with the LeadGen extension installed." },
  { q: "Can I export my leads?", a: "Yes. Organise prospects in My Leads and export them to CSV, with role-based access across your team." },
  { q: "What do the plans cost?", a: "Free is ₹0 and includes 3 scrape queries, website enrichment, the lead dashboard with CSV export and 1 admin user. Growth is ₹2,999 per month and Scale is ₹9,999 per month. See the pricing section above for what each plan includes." },
  { q: "How do I get started?", a: "Create a free workspace; no credit card is required. Run a search, review the leads in My Leads and export your first list." },
];

/* ========================================================== 11. FINAL CTA */

function FinalCta({ api }: { api: Api }) {
  return (
    <section className="l3-final" data-section="final" id="get-started">
      <Scene kind="globe" speed={0.035} distance={4.6} className="l3-final-scene" />
      <div className="l3-final-shade" aria-hidden="true" />
      <div className="l3-chip-float l3-cf-a" aria-hidden="true"><Icon d={P.pin} size={14} /> Lead found</div>
      <div className="l3-chip-float l3-cf-b" aria-hidden="true"><Icon d={P.spark} size={14} /> AI scored</div>
      <div className="l3-chip-float l3-cf-c" aria-hidden="true"><Icon d={P.check} size={14} /> Contact checked</div>
      <div className="lpx-container l3-final-in">
        <Reveal>
          <span className="l3-kicker"><i />Get started</span>
          <h2 className="l3-h2 l3-final-h"><Words text="Your Next Customer Is Out There." accent="Go Find Them." /></h2>
          <p className="l3-lead">Create a free workspace, run your first searches and export your first list today.</p>
          <div className="l3-actions l3-actions-c">
            <a className="l7-btn l7-btn-primary l7-btn-lg l3-btn" href={SIGNUP_URL}>Start Your Free Workspace <Icon d={P.arrow} size={16} /></a>
            <Btn lg kind="ghost" onClick={api.contact}>Talk To Our Team</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- sticky CTA (kept) */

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
  const [tab, setTab] = useState("maps");
  const openFeature = (k: string) => {
    setTab(k);
    scrollToId("showcase");
  };
  const explore = () => scrollToId("showcase");
  return (
    <LandingShell menu={menu} page="lead27" footer={() => <Lead27Footer />}>
      {(api) => (
        <div className="l7 l3">
          <Hero api={api} />
          <Ticker />
          <Discovery api={api} />
          <Engine openFeature={openFeature} />
          <Showcase api={api} tab={tab} setTab={setTab} />
          <Integrations api={api} />
          <HowItWorks api={api} />
          <Compare api={api} />
          <Audience api={api} />
          <div className="l3-pricing" data-section="pricing" id="pricing">
            <Pricing onEnter={api.onEnter} onContact={api.contact} />
          </div>
          <div className="l3-faq" data-section="faq" id="faq">
            <Faq items={FAQ_ITEMS} kicker="FAQ" title="Questions About Lead27" />
          </div>
          <FinalCta api={api} />
          <StickyCta onEnter={api.onEnter} />
          <PromoPopup onExplore={explore} />
        </div>
      )}
    </LandingShell>
  );
}
