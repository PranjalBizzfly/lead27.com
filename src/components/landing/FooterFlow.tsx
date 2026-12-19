"use client";

/* Footer link groups: one link, one group, section 2 (plain CSS columns) and the section 1 "newspaper flow".

   Section 1 flow (website header & footer standard, section 2.3): the left column, the four middle columns and
   the right column read as one continuous flow. Every link group is cut into small tokens (heading + first 3
   links, single links, group button). The tokens are measured in the real column widths, then poured into the
   six columns up to a target height, so every column ends on about the same line. A group may continue into the
   next column. Whole groups are never moved around to fake a level end, because that always leaves a hole. */

import Link from "next/link";
import { usePub } from "@/lib/public-path";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type FootPage = { label: string; href: string; newTab?: boolean; /** Small status tag after the link, e.g. "Live" or "Upcoming" on the deals group. */ badge?: { text: string; tone: "live" | "upcoming" } };
/** `all`: show every link and no group button. */
export type FootSec = { label: string; href?: string; pages: FootPage[]; all?: boolean; /** links shown before the group button (default 8) */ max?: number };
const cap = (g: FootSec) => (g.all ? g.pages.length : g.max ?? MAX_LINKS);

const MAX_LINKS = 8; // links shown per group before the group button
const HEAD_LINKS = 3; // the heading never ends a column without at least this many links
const GROUP_GAP = 36; // group button -> next heading (section 1)

/** A footer link: site paths go through the router, outside / mailto / tel links open normally, no href = plain text. */
export function FootLink({ label, href: raw, newTab, badge, go }: FootPage & { go: (u: string) => void }) {
  const pub = usePub();
  const tag = badge ? <span className="fx-deal-tag" data-tone={badge.tone}>{badge.text}</span> : null;
  if (!raw) return <><span>{label}</span>{tag}</>;
  const href = pub(raw);
  if (!href.startsWith("/")) return <><a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>{tag}</>;
  return <><a href={href} onClick={(e) => { e.preventDefault(); go(href); }}>{label}</a>{tag}</>;
}

/** Group button: shows the section name (not a page count), one line, cut with an ellipsis past 200px. */
export function GroupButton({ s }: { s: FootSec }) {
  const text = `All ${s.label}`;
  const pub = usePub();
  return <Link className="fx-all" href={pub(s.href ?? "/site-map")} title={text} aria-label={text}>{text}</Link>;
}

/** One whole group (section 2). */
export function FootSection({ s, go }: { s: FootSec; go: (u: string) => void }) {
  return (
    <div className="fx-sec">
      <h4 className="fx-head">{s.label}</h4>
      <ul className="fx-list">
        {s.pages.slice(0, cap(s)).map((p, i) => (
          <li key={p.href || `${p.label}-${i}`} className={p.badge ? "fx-deal" : undefined}><FootLink {...p} go={go} /></li>
        ))}
      </ul>
      {s.pages.length > cap(s) && <GroupButton s={s} />}
    </div>
  );
}

/* ---------- tokens ---------- */
type Tok = { g: number; kind: "head" | "link" | "btn"; i: number };
type Model = { groups: FootSec[]; links: FootPage[][]; toks: Tok[]; canBreak: boolean[] };

function buildModel(groups: FootSec[]): Model {
  const links = groups.map((g) => g.pages.slice(0, cap(g)));
  const toks: Tok[] = [];
  const canBreak: boolean[] = [];
  groups.forEach((g, gi) => {
    const n = links[gi].length;
    const btn = g.pages.length > cap(g);
    toks.push({ g: gi, kind: "head", i: 0 });
    canBreak.push(true);
    for (let i = HEAD_LINKS; i < n; i++) {
      toks.push({ g: gi, kind: "link", i });
      // The group button keeps at least its last 2 links with it.
      canBreak.push(!(btn && i === n - 1));
    }
    if (btn) { toks.push({ g: gi, kind: "btn", i: n }); canBreak.push(false); }
  });
  return { groups, links, toks, canBreak };
}

function renderTokens(m: Model, idxs: number[], go: (u: string) => void) {
  const runs: { g: number; head: boolean; links: number[]; btn: boolean }[] = [];
  for (const t of idxs) {
    const k = m.toks[t];
    let run = runs[runs.length - 1];
    if (!run || run.g !== k.g) { run = { g: k.g, head: false, links: [], btn: false }; runs.push(run); }
    if (k.kind === "head") { run.head = true; for (let j = 0; j < Math.min(HEAD_LINKS, m.links[k.g].length); j++) run.links.push(j); }
    else if (k.kind === "link") run.links.push(k.i);
    else run.btn = true;
  }
  return runs.map((run) => {
    const s = m.groups[run.g];
    return (
      <div className="fx-sec" key={`${run.g}-${run.links[0] ?? "b"}`}>
        {run.head && <h4 className="fx-head">{s.label}</h4>}
        {run.links.length > 0 && (
          <ul className="fx-list" aria-label={run.head ? undefined : s.label}>
            {run.links.map((li) => { const p = m.links[run.g][li]; return <li key={p.href || `${p.label}-${li}`} className={p.badge ? "fx-deal" : undefined}><FootLink {...p} go={go} /></li>; })}
          </ul>
        )}
        {run.btn && <GroupButton s={s} />}
      </div>
    );
  });
}

/* ---------- filling the columns ---------- */
function colHeight(m: Model, H: number[][], kind: number, off: number, list: number[]) {
  let h = off;
  list.forEach((t, p) => { h += H[kind][t] + (m.toks[t].kind === "head" && p > 0 ? GROUP_GAP : 0); });
  return h;
}

function pour(m: Model, H: number[][], kindOf: number[], off: number[], T: number, split: boolean) {
  const K = off.length;
  const n = m.toks.length;
  const canBr = (t: number) => (split ? m.canBreak[t] : m.toks[t].kind === "head");
  const cols: number[][] = Array.from({ length: K }, () => []);
  let c = 0;
  let i = 0;
  while (i < n) {
    const list = cols[c];
    const add = H[kindOf[c]][i] + (m.toks[i].kind === "head" && list.length > 0 ? GROUP_GAP : 0);
    if (c === K - 1 || list.length === 0 || colHeight(m, H, kindOf[c], off[c], list) + add / 2 <= T) { list.push(i); i++; continue; }
    // Overflow: break before token i, or back up to the nearest allowed break inside this column.
    let j = i;
    while (j > list[0] && !canBr(j)) j--;
    if (j === list[0]) { list.push(i); i++; continue; }
    list.length = j - list[0];
    c++;
    i = j;
  }
  return cols;
}

/** The columns are slices of one token sequence, so a plan is just its K-1 break positions. Move each break to wherever it
 *  makes the columns end closest together (allowed breaks only), until nothing improves. */
function refine(m: Model, H: number[][], kindOf: number[], off: number[], split: boolean, cols: number[][]): number[][] {
  const K = off.length;
  const n = m.toks.length;
  if (K < 2 || n < K) return cols;
  const canBr = (t: number) => (split ? m.canBreak[t] : m.toks[t].kind === "head");
  const starts = cols.map((l, c) => (c === 0 ? 0 : l.length ? l[0] : n));
  const slice = (a: number, b: number) => Array.from({ length: Math.max(0, b - a) }, (_, k) => a + k);
  const heights = () => starts.map((a, c) => colHeight(m, H, kindOf[c], off[c], slice(a, c === K - 1 ? n : starts[c + 1])));
  const score = () => { const hs = heights(); const mean = hs.reduce((x, y) => x + y, 0) / K; return [Math.max(...hs) - Math.min(...hs), hs.reduce((x, y) => x + (y - mean) ** 2, 0)]; };
  let best = score();
  for (let pass = 0; pass < 60; pass++) {
    let improved = false;
    for (let c = 1; c < K; c++) {
      const keep = starts[c];
      let bestPos = keep;
      for (let p = starts[c - 1] + 1; p < (c === K - 1 ? n : starts[c + 1]); p++) {
        if (!canBr(p)) continue;
        starts[c] = p;
        const sc = score();
        if (sc[0] < best[0] - 0.5 || (Math.abs(sc[0] - best[0]) <= 0.5 && sc[1] < best[1] - 1)) { best = sc; bestPos = p; improved = true; }
      }
      starts[c] = bestPos;
    }
    if (!improved) break;
  }
  return starts.map((a, c) => slice(a, c === K - 1 ? n : starts[c + 1]));
}

function computePlan(m: Model, H: number[][], kindOf: number[], off: number[], split: boolean): number[][] {
  const K = off.length;
  let total = off.reduce((a, b) => a + b, 0);
  m.toks.forEach((t, i) => { total += H[1][i] + (t.kind === "head" && i > 0 ? GROUP_GAP : 0); });
  const base = total / K;
  let best: { cols: number[][]; spread: number; max: number } | null = null;
  for (let T = base * 0.7; T <= base * 1.4; T += 1.5) {
    const cols = pour(m, H, kindOf, off, T, split);
    const hs = cols.map((l, c) => colHeight(m, H, kindOf[c], off[c], l));
    const max = Math.max(...hs);
    const spread = max - Math.min(...hs);
    if (!best || spread < best.spread - 0.5 || (Math.abs(spread - best.spread) <= 0.5 && max < best.max)) best = { cols, spread, max };
  }
  return refine(m, H, kindOf, off, split, best!.cols);
}

/** First paint (server render, before measuring): whole groups, spread by link count. */
function fallbackCols(m: Model, K: number) {
  const cols: number[][] = Array.from({ length: K }, () => []);
  const w = (g: number) => m.links[g].length + 4;
  const total = m.groups.reduce((a, _, g) => a + w(g), 0);
  let acc = 0;
  m.toks.forEach((t, i) => {
    if (t.kind === "head" && i > 0) acc += w(m.toks[i - 1].g);
    cols[Math.min(K - 1, Math.floor((acc / total) * K))].push(i);
  });
  return cols;
}

type Mode = "wide" | "mid" | "narrow";
type Plan = { mode: Mode; sig: string; epoch: number; cols: number[][] };

/** Section 1: fixed left items, fixed right items, and every link group flowing across the columns between. */
export function FooterFlow({ left, right, groups, go }: { left: ReactNode; right: ReactNode; groups: FootSec[]; go: (u: string) => void }) {
  const sig = useMemo(() => groups.map((g) => `${g.label}|${g.href ?? ""}|${g.all ? 1 : 0}|${g.pages.length}|${g.pages.slice(0, cap(g)).map((p) => p.href + p.label).join(",")}`).join("~"), [groups]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const model = useMemo(() => buildModel(groups), [sig]);
  const [mode, setMode] = useState<Mode>("wide");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [epoch, setEpoch] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mRefs = useRef<(HTMLDivElement | null)[]>([]);
  const K = mode === "wide" ? 6 : mode === "mid" ? 2 : 1;
  const valid = !!plan && plan.mode === mode && plan.sig === sig && plan.epoch === epoch;
  const measuring = !valid; // measure the tokens whenever the plan is out of date (first paint, resize, new groups)

  // Layout mode from the viewport: 6 columns, 2 columns (fixed items first), 1 column (groups never split).
  useLayoutEffect(() => {
    const wide = window.matchMedia("(min-width: 1280px)");
    const narrow = window.matchMedia("(max-width: 640px)");
    const upd = () => setMode(wide.matches ? "wide" : narrow.matches ? "narrow" : "mid");
    upd();
    wide.addEventListener("change", upd);
    narrow.addEventListener("change", upd);
    return () => { wide.removeEventListener("change", upd); narrow.removeEventListener("change", upd); };
  }, []);

  // Re-pour when the width changes or the fonts arrive.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = rootRef.current?.clientWidth ?? 0;
    const bump = () => { clearTimeout(timer); timer = setTimeout(() => setEpoch((e) => e + 1), 120); };
    const ro = new ResizeObserver(() => {
      const w = rootRef.current?.clientWidth ?? 0;
      if (Math.abs(w - last) > 1) { last = w; bump(); }
    });
    if (rootRef.current) ro.observe(rootRef.current);
    document.fonts?.ready.then(bump);
    return () => { ro.disconnect(); clearTimeout(timer); };
  }, []);

  useLayoutEffect(() => {
    if (!measuring) return;
    const colW = (c: number) => colRefs.current[c]?.getBoundingClientRect().width ?? 200;
    const rep = mode === "wide" ? [0, 1, K - 1] : [0, 0, 0];
    const H: number[][] = [0, 1, 2].map((k) => {
      const el = mRefs.current[k];
      if (!el) return [];
      el.style.width = `${colW(rep[k])}px`;
      return Array.from(el.children).map((ch) => ch.getBoundingClientRect().height);
    });
    if (!H[1].length) H[1] = H[0];
    if (!H[0].length) H[0] = H[1];
    if (!H[2].length) H[2] = H[1];
    const kindOf = Array.from({ length: K }, (_, c) => (mode === "wide" ? (c === 0 ? 0 : c === K - 1 ? 2 : 1) : 1));
    const off = Array.from({ length: K }, (_, c) => {
      if (mode !== "wide") return 0;
      if (c === 0) return (leftRef.current?.offsetHeight ?? 0) + GROUP_GAP;
      if (c === K - 1) return (rightRef.current?.offsetHeight ?? 0) + GROUP_GAP;
      return 0;
    });
    const cols = computePlan(model, H, kindOf, off, mode !== "narrow");
    setPlan({ mode, sig, epoch, cols }); // measured, then poured before the browser paints
  }, [measuring, mode, model, sig, epoch, K]);

  const cols = plan && plan.mode === mode && plan.sig === sig ? plan.cols : fallbackCols(model, K);
  const fcol = (c: number) => (
    <div className="fx-fcol" key={c} ref={(el) => { colRefs.current[c] = el; }} data-col={c}>{renderTokens(model, cols[c] ?? [], go)}</div>
  );
  const all = model.toks.map((_, i) => i);
  const kinds = mode === "wide" ? [0, 1, 2] : [1];

  return (
    <div className="fx-top" ref={rootRef} data-mode={mode} data-flow={valid ? "ready" : "pending"}>
      <div className="fx-brand">
        <div className="fx-fixed" ref={leftRef}>{left}</div>
        {mode === "wide" && fcol(0)}
      </div>
      <div className="fx-mid">
        {mode === "wide" ? [1, 2, 3, 4].map(fcol) : mode === "mid" ? [0, 1].map(fcol) : fcol(0)}
      </div>
      <div className="fx-side">
        <div className="fx-fixed" ref={rightRef}>{right}</div>
        {mode === "wide" && fcol(K - 1)}
      </div>
      {measuring && (
        <div className="fx-measure" aria-hidden="true">
          {kinds.map((k) => (
            <div key={k} ref={(el) => { mRefs.current[k] = el; }}>
              {all.map((i) => <div key={i} className="fx-tok">{renderTokens(model, [i], () => {})}</div>)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
