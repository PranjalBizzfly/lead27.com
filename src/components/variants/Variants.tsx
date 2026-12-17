"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { reduced, useActiveId, useInView, useScrollProgress } from "./hooks";
import "./variants.css";

export type VSection = { id: string; title: string; body: string[]; bullets?: string[] };
const num = (i: number) => String(i + 1).padStart(2, "0");

function Paras({ s, lead = true }: { s: VSection; lead?: boolean }) {
  return <>{s.body.map((b, i) => <p key={i} className={lead && i === 0 ? "v-lead" : undefined}>{b}</p>)}</>;
}

/* ------------------------------------------------------------------ Chapters: sticky chapter rail + scroll-linked progress */
export function ChaptersBody({ sections, meta }: { sections: VSection[]; meta?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollProgress(root);
  const ids = useMemo(() => sections.map((s) => s.id), [sections]);
  const active = useActiveId(ids);
  return (
    <div className="vc" ref={root}>
      <nav className="vc-rail" aria-label="Chapters">
        {meta && <span className="vc-meta">{meta}</span>}
        <i className="vc-line" aria-hidden="true"><em /></i>
        <ol>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} data-on={i === active} aria-current={i === active ? "true" : undefined}
                onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                <b>{num(i)}</b><span>{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="vc-main">
        {sections.map((s) => <Chapter key={s.id} s={s} />)}
      </div>
    </div>
  );
}
function Chapter({ s }: { s: VSection }) {
  const [ref, rv] = useInView<HTMLElement>();
  return (
    <section ref={ref} id={s.id} className="vc-ch" data-rv={rv}>
      <h2>{s.title}</h2>
      <Paras s={s} />
      {s.bullets && <ul className="vc-list">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
    </section>
  );
}

/* ------------------------------------------------------------------ Story: scroll-drawn spine with alternating nodes */
export function StoryBody({ sections }: { sections: VSection[] }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollProgress(root);
  return (
    <div className="vs" ref={root}>
      <i className="vs-spine" aria-hidden="true"><em /></i>
      {sections.map((s, i) => <StoryNode key={s.id} s={s} i={i} />)}
    </div>
  );
}
function StoryNode({ s, i }: { s: VSection; i: number }) {
  const [ref, rv] = useInView<HTMLElement>();
  return (
    <section ref={ref} id={s.id} className="vs-node" data-side={i % 2 ? "r" : "l"} data-rv={rv}>
      <span className="vs-dot" aria-hidden="true" />
      <div className="vs-card">
        <span className="vs-label">Chapter {num(i)}</span>
        <h2>{s.title}</h2>
        <Paras s={s} lead={false} />
        {s.bullets && <ul className="vs-tags">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Agenda: expanding rows */
export function AgendaBody({ sections }: { sections: VSection[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const uid = useId();
  const all = open.size === sections.length;
  const toggle = (i: number) => setOpen((o) => { const n = new Set(o); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="va">
      <div className="va-head">
        <span>{sections.length} parts</span>
        <button type="button" onClick={() => setOpen(all ? new Set() : new Set(sections.map((_, i) => i)))}>{all ? "Collapse all" : "Expand all"}</button>
      </div>
      <ol>
        {sections.map((s, i) => {
          const o = open.has(i);
          return (
            <li key={s.id} id={s.id} data-open={o}>
              <h2>
                <button type="button" aria-expanded={o} aria-controls={`${uid}-${i}`} onClick={() => toggle(i)}>
                  <b>{num(i)}</b><span>{s.title}</span><i aria-hidden="true" />
                </button>
              </h2>
              {!o && s.body[0] && <p className="va-peek" aria-hidden="true">{s.body[0]}</p>}
              <div id={`${uid}-${i}`} role="region" className="va-panel" data-open={o}>
                <div><div className="va-in">
                  <Paras s={s} lead={false} />
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </div></div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ Flow: connected steps with a travelling packet */
export function FlowBody({ sections }: { sections: VSection[] }) {
  const [a, setA] = useState(0);
  const uid = useId();
  const s = sections[a];
  const go = (i: number) => setA(Math.max(0, Math.min(sections.length - 1, i)));
  const n = sections.length;
  return (
    <div className="vf">
      <div className="vf-scroll">
        <div className="vf-inner" style={{ ["--n" as string]: n }} role="tablist" aria-label="Steps"
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(a + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(a - 1); } }}>
          <i className="vf-line" aria-hidden="true"><em style={{ width: `${n > 1 ? (a / (n - 1)) * 100 : 100}%` }} /><u /></i>
          {sections.map((x, i) => (
            <button key={x.id} type="button" role="tab" id={`${uid}-t${i}`} aria-selected={i === a} aria-controls={`${uid}-p`} tabIndex={i === a ? 0 : -1}
              data-done={i < a} onClick={() => go(i)} className="vf-node">
              <b>{num(i)}</b><span>{x.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="vf-panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${a}`} key={a}>
        <span className="vf-step">Step {a + 1} of {n}</span>
        <h2>{s.title}</h2>
        <Paras s={s} lead={false} />
        {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        <div className="vf-nav">
          <button type="button" disabled={a === 0} onClick={() => go(a - 1)}>← Previous</button>
          <button type="button" disabled={a === n - 1} onClick={() => go(a + 1)}>Next →</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Tension gauge: an illustrative balance */
export function TensionGauge({ left, right }: { left: string; right: string }) {
  const [v, setV] = useState(50);
  const [touched, setTouched] = useState(false);
  const tilt = (v - 50) * 0.24; // degrees; right side down when v > 50
  return (
    <div className="vg">
      <svg viewBox="0 0 360 150" aria-hidden="true" className="vg-svg">
        <path d="M180 62v70M140 132h80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".5" />
        <g className={touched ? "" : "vg-sway"} style={touched ? { transform: `rotate(${tilt}deg)`, transformOrigin: "180px 62px", transition: "transform .35s cubic-bezier(.2,.8,.2,1)" } : { transformOrigin: "180px 62px" }}>
          <path d="M40 62h280" stroke="url(#vg-g)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="62" r="9" fill="var(--brand-blue)" /><circle cx="320" cy="62" r="9" fill="var(--brand-teal)" />
          <path d="M40 71v28M320 71v28" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
          <rect x="14" y="99" width="52" height="8" rx="4" fill="var(--brand-blue)" opacity=".85" /><rect x="294" y="99" width="52" height="8" rx="4" fill="var(--brand-teal)" opacity=".85" />
        </g>
        <circle cx="180" cy="62" r="7" fill="var(--color-surface)" stroke="var(--brand-indigo)" strokeWidth="3" />
        <defs><linearGradient id="vg-g" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="320" y2="0"><stop offset="0" stopColor="var(--brand-blue)" /><stop offset="1" stopColor="var(--brand-teal)" /></linearGradient></defs>
      </svg>
      <div className="vg-row"><b>{left}</b><b>{right}</b></div>
      <input type="range" min={0} max={100} value={v} aria-label={`Balance between ${left} and ${right}`} onChange={(e) => { setTouched(true); setV(+e.target.value); }} />
      <p>An illustration of holding two things at once. Drag the slider: there is no right setting.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ Index: searchable editorial rows */
export type IndexItem = { href: string; title: string; desc: string };
export function IndexHub({ items, label }: { items: IndexItem[]; label: string }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => { const t = q.trim().toLowerCase(); return t ? items.filter((x) => (x.title + " " + x.desc).toLowerCase().includes(t)) : items; }, [q, items]);
  const id = useId();
  return (
    <div className="vi">
      {items.length >= 8 && (
        <div className="vi-top">
          <label htmlFor={id} className="sr-only">Search {label}</label>
          <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${label.toLowerCase()}`} autoComplete="off" />
          <span role="status" aria-live="polite">{shown.length === items.length ? `${items.length} pages` : `${shown.length} of ${items.length}`}</span>
        </div>
      )}
      <ol>
        {shown.map((x, i) => <IndexRow key={x.href} x={x} i={i} />)}
      </ol>
      {shown.length === 0 && <p className="vi-empty">No page matches “{q}”. Try a shorter word.</p>}
    </div>
  );
}
function IndexRow({ x, i }: { x: IndexItem; i: number }) {
  const [ref, rv] = useInView<HTMLLIElement>();
  return (
    <li ref={ref} data-rv={rv}>
      <Link href={x.href}>
        <b>{num(i)}</b>
        <span className="vi-t">{x.title}</span>
        <span className="vi-d">{x.desc}</span>
        <i aria-hidden="true">→</i>
      </Link>
    </li>
  );
}

/* ------------------------------------------------------------------ Ecosystem: pages around the Lead27 core */
export function EcosystemMap({ nodes, total }: { nodes: { title: string; href: string }[]; total: number }) {
  const n = nodes.length;
  const R = 128;
  return (
    <div className="ve">
      <svg viewBox="-200 -170 400 340" role="group" aria-label="Map of platform pages around Lead27">
        <defs><radialGradient id="ve-c"><stop offset="0" stopColor="var(--brand-indigo)" /><stop offset="1" stopColor="var(--brand-blue)" /></radialGradient></defs>
        {nodes.map((_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return <line key={i} className="ve-link" x1={0} y1={0} x2={Math.cos(a) * R} y2={Math.sin(a) * R * 0.85} style={{ animationDelay: `${i * 0.15}s` }} />; })}
        <circle r="44" fill="url(#ve-c)" className="ve-core" />
        <text y="5" textAnchor="middle" className="ve-core-t">Lead27</text>
        {nodes.map((x, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2; const cx = Math.cos(a) * R, cy = Math.sin(a) * R * 0.85;
          const anchor = Math.abs(cx) < 8 ? "middle" : cx > 0 ? "start" : "end"; const tx = anchor === "middle" ? 0 : cx > 0 ? 16 : -16;
          return (
            <a key={x.href} href={x.href} className="ve-node">
              <circle cx={cx} cy={cy} r="9" />
              <text x={cx + tx} y={cy + (anchor === "middle" ? (cy < 0 ? -16 : 26) : 4)} textAnchor={anchor}>{x.title}</text>
            </a>
          );
        })}
      </svg>
      <p>{n} of {total} platform pages, shown around Lead27. Every page is listed below.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ Integrations: sources → Lead27 → out */
export function IntegrationsFlow({ inputs, core, outputs }: { inputs: string[]; core: string[]; outputs: string[] }) {
  const col = (title: string, xs: string[]) => (
    <div className="vx-col"><h2>{title}</h2><ul>{xs.map((x, i) => <li key={x} style={{ ["--i" as string]: i }}>{x}</li>)}</ul></div>
  );
  return (
    <div className="vx" role="group" aria-label="How Lead27 connects: sources, what runs inside, and ways out">
      {col("In: sources and run modes", inputs)}
      <div className="vx-arrow" aria-hidden="true"><i /><i /><i /></div>
      <div className="vx-core"><span>Lead27</span>{col("Built in", core)}</div>
      <div className="vx-arrow" aria-hidden="true"><i /><i /><i /></div>
      {col("Out: export and API", outputs)}
    </div>
  );
}

/* ------------------------------------------------------------------ Showcase: module list + featured panel (auto-cycles, pauses on hover/focus) */
const CYCLE = 7000;
export function ModuleShowcase({ sections, kicker }: { sections: VSection[]; kicker: string }) {
  const [a, setA] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = sections.length;
  const uid = useId();
  useEffect(() => {
    const el = root.current; if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const auto = seen && !paused && !reduced();
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setA((x) => (x + 1) % n), CYCLE);
    return () => clearTimeout(t);
  }, [auto, a, n]);
  const s = sections[a];
  return (
    <div className="vm" ref={root} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <ul className="vm-list" role="tablist" aria-orientation="vertical" aria-label={kicker}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setA((x) => (x + 1) % n); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setA((x) => (x + n - 1) % n); } }}>
        {sections.map((x, i) => (
          <li key={x.id}>
            <button type="button" role="tab" id={`${uid}-t${i}`} aria-selected={i === a} aria-controls={`${uid}-p`} tabIndex={i === a ? 0 : -1} onClick={() => setA(i)} data-on={i === a}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /></svg>
              <span>{x.title}</span>
              <em>{x.bullets?.length ? `${x.bullets.length} points` : "Overview"}</em>
              {i === a && auto && <i className="vm-fill" style={{ animationDuration: `${CYCLE}ms` }} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
      <div className="vm-panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${a}`} key={a}>
        <div className="vm-layers" aria-hidden="true"><i /><i /><i /></div>
        <span className="vm-kicker"><b /> Part {String(a + 1).padStart(2, "0")} of {String(n).padStart(2, "0")}</span>
        <h2>{s.title}</h2>
        {s.body.map((b, i) => <p key={i}>{b}</p>)}
        {s.bullets && <ul className="vm-rows">{s.bullets.map((b) => <li key={b}><span aria-hidden="true">✓</span>{b}</li>)}</ul>}
        <p className="vm-hint">{auto ? "Auto-cycling · hover or click any part" : "Choose any part from the list"}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Ticker: scrolling strip of the page's topics */
export function Ticker({ items }: { items: string[] }) {
  return (
    <div className="vt" role="presentation">
      <div className="vt-track">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 ? "true" : undefined}>{items.map((t) => <li key={t}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>{t}</li>)}</ul>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Stats: counters that count up once when seen */
export function StatStrip({ stats }: { stats: { n: number; label: string; suffix?: string }[] }) {
  const [ref, rv] = useInView<HTMLDivElement>();
  const [vals, setVals] = useState<number[]>(() => stats.map(() => 0));
  useEffect(() => {
    if (rv !== "in") return;
    if (reduced()) { queueMicrotask(() => setVals(stats.map((s) => s.n))); return; }
    const t0 = performance.now(); let raf = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1100); const e = 1 - Math.pow(1 - k, 3); setVals(stats.map((s) => Math.round(s.n * e))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [rv, stats]);
  return (
    <div className="vn" ref={ref} data-rv={rv}>
      {stats.map((s, i) => <div key={s.label}><b aria-label={`${s.n}${s.suffix ?? ""}`}>{vals[i]}{s.suffix}</b><span>{s.label}</span></div>)}
    </div>
  );
}
