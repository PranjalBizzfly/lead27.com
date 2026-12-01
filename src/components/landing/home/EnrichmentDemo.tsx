"use client";

/* "From Raw Listing To Scored Lead": one sample record shown at three stages, side by side.
   Not a dashboard. All records are sample data; no real search is performed. */

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { EASE, Icon, SampleTag, useOnScreen, type IconKind } from "./shared";
import "./enrich.css";

const SOURCES = ["Google Maps", "LinkedIn", "IndiaMART"] as const;
type Source = (typeof SOURCES)[number];
const SOURCE_ICON: Record<Source, IconKind> = { "Google Maps": "pin", LinkedIn: "network", IndiaMART: "store" };

type Rec = { name: string; initials: string; category: string; query: string; rating?: string; score: number; factors: [number, number, number, number] };
const DATA: Record<Source, Rec> = {
  "Google Maps": { name: "Dr. Kunal Pawar Dental Clinic", initials: "KP", category: "Dental care", query: "Dentists in Pune, Maharashtra", rating: "4.9 (140+ reviews)", score: 88, factors: [92, 84, 90, 80] },
  LinkedIn: { name: "Northstar Software", initials: "NS", category: "Business services", query: "Software companies in Bengaluru", score: 82, factors: [86, 80, 84, 74] },
  IndiaMART: { name: "Pune Industrial Supplies", initials: "PI", category: "Industrial supplies", query: "Industrial suppliers in Pune", score: 79, factors: [82, 78, 70, 76] },
};
const FACTORS = ["Data Quality", "Business Potential", "Website Health", "Buying Intent"];
const STEPS = [
  { key: "raw", n: "01", title: "Raw Listing", text: "A business found by your search, with only its name and category." },
  { key: "enriched", n: "02", title: "Enriched", text: "Contact details added and checked: phone format, email domain, website." },
  { key: "scored", n: "03", title: "Scored", text: "An AI lead score from four factors, so you know who to call first." },
] as const;

export function EnrichmentDemo() {
  const reduced = useReducedMotion();
  const uid = useId();
  const ref = useRef<HTMLElement>(null);
  const on = useOnScreen(ref);
  const [source, setSource] = useState<Source>("Google Maps");
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const r = DATA[source];

  // Gently walks through the three stages while on screen, until the visitor takes over.
  useEffect(() => {
    if (!on || !auto || reduced) return;
    const t = setInterval(() => setActive((a) => (a + 1) % 3), 2600);
    return () => clearInterval(t);
  }, [on, auto, reduced]);

  const pickStep = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section className="lpx-section h27-section h28-enrich" id="enrichment-demo" ref={ref} aria-labelledby={`${uid}-t`}>
      <div className="lpx-container">
        <div className="h27-head">
          <span className="lpx-eyebrow">Live Lead Enrichment</span>
          <h2 id={`${uid}-t`}>From Raw Listing To Scored Lead</h2>
          <p>Pick a source and follow one sample record as it becomes contact-ready and ranked.</p>
        </div>

        <div className="h28-sources" role="group" aria-label="Choose a sample source">
          {SOURCES.map((s) => (
            <button key={s} type="button" aria-pressed={source === s} onClick={() => setSource(s)}>
              <Icon kind={SOURCE_ICON[s]} size={14} />
              {s}
            </button>
          ))}
        </div>
        <p className="h28-query"><Icon kind="search" size={14} /> {r.query}</p>

        <ol className="h28-flow">
          {STEPS.map((st, i) => (
            <motion.li
              key={st.key}
              className="h28-step"
              data-active={active === i}
              data-done={active > i}
              initial={reduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}
            >
              <button type="button" className="h28-step-head" aria-pressed={active === i} onClick={() => pickStep(i)}>
                <span className="h28-n">{st.n}</span>
                <span>
                  <strong>{st.title}</strong>
                  <small>{st.text}</small>
                </span>
              </button>

              <motion.div key={`${source}-${st.key}`} className="h28-card" initial={reduced ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}>
                <div className="h28-id">
                  <span className="h28-avatar">{r.initials}</span>
                  <div>
                    <h3>{r.name}</h3>
                    <small>{r.category} · {source}</small>
                  </div>
                </div>

                {st.key === "raw" && (
                  <ul className="h28-rows is-muted">
                    <li><Icon kind="phone" size={13} />Phone not checked</li>
                    <li><Icon kind="mail" size={13} />Email not found</li>
                    <li><Icon kind="globe" size={13} />Website not audited</li>
                  </ul>
                )}
                {st.key === "enriched" && (
                  <ul className="h28-rows">
                    <li><Icon kind="phone" size={13} />+91 98XX XXX XXX<em>Format Checked</em></li>
                    <li><Icon kind="mail" size={13} />contact@example.com<em>MX Checked</em></li>
                    {r.rating ? <li><Icon kind="star" size={13} />{r.rating}</li> : <li><Icon kind="globe" size={13} />Website reachable<em>SSL</em></li>}
                  </ul>
                )}
                {st.key === "scored" && (
                  <div className="h28-score">
                    <div className="h28-ring" style={{ "--v": r.score } as React.CSSProperties}>
                      <b>{r.score}</b>
                      <small>/100</small>
                    </div>
                    <ul className="h28-factors">
                      {FACTORS.map((f, k) => (
                        <li key={f}>
                          <span>{f}</span>
                          <i><motion.em key={`${source}-${f}`} initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: r.factors[k] / 100 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 + k * 0.08 }} /></i>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>

              {i < 2 && <span className="h28-link" aria-hidden="true"><Icon kind="arrow" size={16} /></span>}
            </motion.li>
          ))}
        </ol>

        <div className="h28-foot">
          <SampleTag>Sample Data · No Real Search</SampleTag>
        </div>
      </div>
    </section>
  );
}
