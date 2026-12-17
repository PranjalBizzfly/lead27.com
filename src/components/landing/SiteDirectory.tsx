"use client";

import { TypedText } from "@/components/TypedText";
import Link from "next/link";
import { usePub } from "@/lib/public-path";
import { useMemo, useState, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import type { SiteMenu } from "@/content/menu";
import { LandingShell } from "./Landing";
import { FxLayer } from "@/components/fx/FxLayer";

const Chevron = ({ up }: { up: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: up ? "rotate(180deg)" : undefined, transition: "transform .2s" }}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Directory({ menu }: { menu: SiteMenu }) {
  const pub = usePub();
  const sections = menu.directory;
  const total = sections.reduce((s, d) => s + d.pages.length, 0);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [closed, setClosed] = useState<Set<string>>(new Set());
  const term = q.trim().toLowerCase();

  const shown = useMemo(
    () =>
      sections
        .filter((s) => !filter || s.label === filter)
        .map((s) => ({ ...s, pages: term ? s.pages.filter((p) => p.label.toLowerCase().includes(term)) : s.pages }))
        .filter((s) => s.pages.length),
    [sections, filter, term],
  );
  const shownCount = shown.reduce((s, d) => s + d.pages.length, 0);
  const allClosed = shown.length > 0 && shown.every((s) => closed.has(s.label));

  const toggle = (label: string) =>
    setClosed((c) => {
      const n = new Set(c);
      if (n.has(label)) n.delete(label);
      else n.add(label);
      return n;
    });

  return (
    <>
      <section className="sd-hero" data-dz-pause>
        <FxLayer />
        <div className="pp-grid-bg" aria-hidden="true" />
        <div className="hero-plane" aria-hidden="true" />
        <div className="sd-par par-slow" aria-hidden="true"><div className="pp-orb pp-orb-a" /></div>
        <div className="lpx-container relative z-10">
          <nav className="sd-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Explore All Pages</span>
          </nav>
          <span className="sd-badge"><i aria-hidden="true" />Directory</span>
          <h1 className="sd-title"><TypedText text="Every Page, In One Place" /></h1>
          <p className="sd-lead">
            {total} pages across {sections.length} sections. Filter by section, or type to find a page by name.
          </p>
        </div>
      </section>

      <section className="sd-body">
        <div className="lpx-container">
          <div className="sd-panel pp-glass">
            <div className="sd-toolbar">
              <label className="sd-search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages…" aria-label="Search pages" />
              </label>
              <span className="sd-count">{shownCount} Pages</span>
              <button
                type="button"
                className="sd-collapse"
                onClick={() => setClosed(allClosed ? new Set() : new Set(shown.map((s) => s.label)))}
              >
                {allClosed ? "Expand All" : "Collapse All"}
              </button>
            </div>
            <div className="sd-chips" role="group" aria-label="Filter by section">
              <button type="button" data-on={filter === null} onClick={() => setFilter(null)}>
                All <small>{total}</small>
              </button>
              {sections.map((s) => (
                <button key={s.label} type="button" data-on={filter === s.label} onClick={() => setFilter(filter === s.label ? null : s.label)}>
                  {s.label} <small>{s.pages.length}</small>
                </button>
              ))}
            </div>
          </div>

          {shown.length === 0 && <p className="sd-empty">No pages match “{q.trim()}”.</p>}

          {shown.map((s) => {
            const open = !closed.has(s.label) || !!term;
            const id = `sd-${slug(s.label)}`;
            return (
              <motion.div key={s.label} className="sd-group" initial={{ opacity: 0, y: 26, rotateX: 10, transformPerspective: 1000 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.45 }}>
                <div className="sd-group-head">
                  <h2>{s.label}</h2>
                  <button type="button" aria-expanded={open} aria-controls={id} onClick={() => toggle(s.label)}>
                    {s.pages.length} Pages <Chevron up={open} />
                  </button>
                </div>
                {open && (
                  <ul id={id} className="sd-links">
                    {s.pages.map((p) => (
                      <li key={p.href}>
                        <Link href={pub(p.href)}>{p.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function SiteDirectory({ menu, faq }: { menu: SiteMenu; faq?: ReactNode }) {
  return <MotionConfig reducedMotion="user"><LandingShell menu={menu} page="site-map" faq={faq}>{() => <Directory menu={menu} />}</LandingShell></MotionConfig>;
}
