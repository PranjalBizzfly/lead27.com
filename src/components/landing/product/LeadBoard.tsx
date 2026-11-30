"use client";

/* Decorative dashboard-style mockup for product pages. Uses only facts already stated on the site:
   the three sources, the example search, the record checks, scoring factors and the 3-step flow.
   No numbers, names or results are invented. */

import { motion, useReducedMotion } from "motion/react";

const SOURCES = ["Google Maps", "LinkedIn", "IndiaMART"];
const CHECKS = ["Email Syntax", "Domain MX", "Phone Format"];
const SCORING = ["Data Quality", "Business Potential", "Website Health", "Buying Intent"];
const STEPS = ["Search", "Understand", "Connect"];

export function LeadBoard({ query = "dentists in Pune" }: { query?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="pb-board" aria-hidden="true">
      <div className="pb-bar">
        <i /><i /><i />
        <span>Lead27 Workspace</span>
      </div>
      <div className="pb-body">
        <div className="pb-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span>{query}</span>
          <b>Run</b>
        </div>
        <div className="pb-chips">
          {SOURCES.map((s, i) => (
            <span key={s} data-on={i === 0}>{s}</span>
          ))}
        </div>
        <div className="pb-grid">
          <div className="pb-panel">
            <small>Record Checks</small>
            {CHECKS.map((c, i) => (
              <motion.div key={c} className="pb-check" initial={reduce ? false : { opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, duration: 0.4 }}>
                <span className="pb-dot" />
                {c}
              </motion.div>
            ))}
          </div>
          <div className="pb-panel">
            <small>AI Lead Scoring</small>
            {SCORING.map((s, i) => (
              <div key={s} className="pb-meter">
                <span>{s}</span>
                <motion.i initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }} style={{ width: `${92 - i * 14}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="pb-flow">
          {STEPS.map((s, i) => (
            <span key={s}>
              <em>{`0${i + 1}`}</em>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
