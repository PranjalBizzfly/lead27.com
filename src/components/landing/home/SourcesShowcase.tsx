"use client";

/* Lead sources as depth cards with brand-neutral icons (no third-party logos). */

import { motion, useReducedMotion } from "motion/react";
import { EASE, Icon, type IconKind } from "./shared";

const ITEMS: { name: string; icon: IconKind; line: string; sample: string }[] = [
  { name: "Google Maps", icon: "pin", line: "Local businesses by industry and location.", sample: "Dentists in Pune, Maharashtra" },
  { name: "LinkedIn", icon: "network", line: "Companies for B2B prospecting.", sample: "Software companies in Bengaluru" },
  { name: "IndiaMART", icon: "store", line: "Suppliers and manufacturers.", sample: "Industrial suppliers in Pune" },
];

export function SourcesShowcase() {
  const reduced = useReducedMotion();
  return (
    <section className="h27-section h27-sources" aria-labelledby="h27-sources-t">
      <div className="lpx-container">
        <div className="h27-head">
          <span className="lpx-eyebrow">Sources</span>
          <h2 id="h27-sources-t">Find Leads Across These Sources</h2>
          <p>Leads from Google Maps, LinkedIn and IndiaMART, enriched and organised in one workspace.</p>
        </div>
        <div className="h27-src-grid">
          {ITEMS.map((s, i) => (
            <motion.article
              key={s.name}
              className="h27-src"
              initial={reduced ? false : { opacity: 0, y: 26, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            >
              <div className="h27-src-ico" aria-hidden="true">
                <span><Icon kind={s.icon} size={24} sw={1.6} /></span>
              </div>
              <h3>{s.name}</h3>
              <p>{s.line}</p>
              <div className="h27-src-q">
                <Icon kind="search" size={13} />
                <span>{s.sample}</span>
                <small>Sample Query</small>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
