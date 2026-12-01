"use client";

/* Discovery -> Enrichment -> Outreach as tilted 3D panels, revealed with a staggered scroll trigger. */

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { EASE, Icon, type IconKind, useOnScreen } from "./shared";

const STAGES: { n: string; k: string; title: string; icon: IconKind; points: string[] }[] = [
  { n: "01", k: "Discovery", title: "Find Your Ideal Customers.", icon: "search", points: ["Google Maps, LinkedIn & IndiaMART", "Background workers handle the search"] },
  { n: "02", k: "Enrichment", title: "Know More Before You Reach Out.", icon: "layers", points: ["Email syntax, domain & phone format checks", "Websites, reviews & social profiles"] },
  { n: "03", k: "Outreach", title: "Start The Next Conversation.", icon: "send", points: ["Personalized drafts & email threads", "My Leads organisation & CSV export"] },
];

export function PipelineFlow() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const on = useOnScreen(ref);
  return (
    <section className="lpx-section h27-section h27-pipe" ref={ref} aria-labelledby="h27-pipe-t">
      <div className="lpx-container">
        <div className="h27-head">
          <span className="lpx-eyebrow">The Pipeline</span>
          <h2 id="h27-pipe-t">Discovery, Enrichment, Outreach</h2>
          <p>Three stages, one workspace. Every lead moves forward with its context attached.</p>
        </div>
        <div className="h27-pipe-row" data-active={on}>
          <div className="h27-pipe-beam" aria-hidden="true"><i /></div>
          {STAGES.map((s, i) => (
            <motion.article
              key={s.k}
              className="h27-pipe-card"
              initial={reduced ? false : { opacity: 0, y: 40, rotateY: i === 0 ? 14 : i === 2 ? -14 : 0, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.18 }}
            >
              <div className="h27-pipe-top">
                <span className="h27-pipe-ico"><Icon kind={s.icon} size={20} /></span>
              </div>
              <span className="h27-pipe-k">{s.k}</span>
              <h3>{s.title}</h3>
              <ul>
                {s.points.map((p) => (
                  <li key={p}><Icon kind="check" size={13} sw={2.4} />{p}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
