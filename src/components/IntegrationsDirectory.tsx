"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CATEGORIES, DIRECTORY, KINDS, LETTERS, POPULAR, categoryCount, categoryName, hasLetter, letterOf, type DirectoryItem } from "@/content/integrations-directory";

const PAGE = 12;
const ICONS: Record<string, string> = {
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
  x: "M6 6l12 12M18 6L6 18",
  chat: "M4 5h16v11H9l-5 4z",
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
};
const Ico = ({ n, size = 22 }: { n: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n] ?? ICONS.grid} /></svg>
);

type Sort = "popular" | "az" | "category";
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

function score(d: DirectoryItem, ws: string[]): number {
  if (!ws.length) return 0;
  const name = d.name.toLowerCase(), catg = categoryName(d.category).toLowerCase(), kw = d.keywords.toLowerCase();
  const rest = `${d.summary} ${d.audience} ${d.kind}`.toLowerCase();
  let total = 0;
  for (const w of ws) {
    if (name.includes(w)) total += 5;
    else if (catg.includes(w) || kw.includes(w)) total += 3;
    else if (rest.includes(w)) total += 1;
    else return -1; // every word must match
  }
  return total;
}

function Mark({ text, q }: { text: string; q: string }): ReactNode {
  const ws = words(q);
  if (!ws.length) return text;
  const re = new RegExp(`(${ws.map(esc).join("|")})`, "ig");
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i} className="rounded bg-brass/20 px-0.5 text-inherit">{p}</mark> : p));
}

const ctl = "min-h-11 rounded-xl border border-line bg-surface text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brass)]";

function LinkList({ title, items, first = 5 }: { title: string; items: { label: string; onClick?: () => void; href?: string }[]; first?: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, first);
  return (
    <div>
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <ul className="mt-3 space-y-1">
        {shown.map((i) => (
          <li key={i.label}>
            {i.href ? <Link href={i.href} className="inline-flex min-h-9 items-center text-sm text-muted hover:text-brass">{i.label}</Link>
              : <button type="button" onClick={i.onClick} className="inline-flex min-h-9 items-center text-left text-sm text-muted hover:text-brass">{i.label}</button>}
          </li>
        ))}
      </ul>
      {items.length > first && <button type="button" aria-pressed={all} onClick={() => setAll(!all)} className="mt-1 min-h-9 text-sm font-semibold text-brass">{all ? "Show less" : "Show more"}</button>}
    </div>
  );
}

export function IntegrationsDirectory({ strip }: { strip: { title: string; text: string; href: string; icon: string }[] }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState<Sort>("popular");
  const [limit, setLimit] = useState(PAGE);
  const [focus, setFocus] = useState(false);
  const ready = useRef(false);

  // Read ?q= ?category= ?letter= once on mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category") ?? "", l = p.get("letter") ?? "";
    const t = window.setTimeout(() => {
      setQ(p.get("q") ?? "");
      if (CATEGORIES.some((x) => x.id === c)) setCategory(c);
      if (/^([A-Z]|0-9)$/.test(l)) setLetter(l);
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready.current) return;
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (category) p.set("category", category);
    if (letter) p.set("letter", letter);
    const s = p.toString();
    history.replaceState(null, "", window.location.pathname + (s ? `?${s}` : ""));
  }, [q, category, letter]);

  const ws = words(q);
  const scored = useMemo(() => DIRECTORY.map((d) => ({ d, s: score(d, ws) })).filter((x) => x.s >= 0), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = scored.filter(({ d }) => (!category || d.category === category) && (!letter || letterOf(d.name) === letter));
  const tabCount = (k: string) => base.filter(({ d }) => !k || d.kind === k).length;
  const list = useMemo(() => {
    const out = base.filter(({ d }) => !kind || d.kind === kind);
    return out.sort((a, b) => {
      if (ws.length && b.s !== a.s) return b.s - a.s;
      if (sort === "az") return a.d.name.localeCompare(b.d.name);
      if (sort === "category") return categoryName(a.d.category).localeCompare(categoryName(b.d.category)) || a.d.name.localeCompare(b.d.name);
      return (a.d.popular ?? 99) - (b.d.popular ?? 99) || a.d.name.localeCompare(b.d.name);
    }).map((x) => x.d);
  }, [scored, category, letter, kind, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = !!(q || category || letter || kind);
  const clear = () => { setQ(""); setCategory(""); setLetter(""); setKind(""); setLimit(PAGE); };
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setLimit(PAGE); };
  const jump = () => window.setTimeout(() => document.getElementById("int-results")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }), 0);
  const heading = category ? categoryName(category) : letter ? `Integrations starting with ${letter}` : "All integrations";
  const shown = list.slice(0, limit);
  const suggestions = q ? [...scored].sort((a, b) => b.s - a.s).slice(0, 5).map((x) => x.d) : [];
  // Only offer search terms that return something.
  const tops = ["Data source", "API key", "CSV export", "Email checks", "Browser extension", "Worker"].filter((t) => DIRECTORY.some((d) => score(d, words(t)) >= 0));

  return (
    <div>
      <div role="search" className="relative">
        <label htmlFor="int-q" className="sr-only">Search integrations</label>
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"><Ico n="search" /></span>
        <input id="int-q" type="text" value={q} autoComplete="off" placeholder="Search integrations: Google Maps, API, CSV…"
          onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} onFocus={() => setFocus(true)} onBlur={() => window.setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => e.key === "Escape" && (setQ(""), setLimit(PAGE))}
          className={`${ctl} h-14 w-full pl-12 pr-12 text-base`} />
        {q && <button type="button" aria-label="Clear search" onClick={() => setQ("")} className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-muted hover:text-ink"><Ico n="x" size={18} /></button>}
        {focus && q && suggestions.length > 0 && (
          <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-lift)]">
            {suggestions.map((s) => (
              <li key={s.slug}><Link href={s.href} className="flex min-h-11 items-center justify-between gap-3 px-4 py-2 text-sm hover:bg-surface-2"><span className="font-medium text-ink"><Mark text={s.name} q={q} /></span><span className="text-xs text-muted">{s.kind}</span></Link></li>
            ))}
          </ul>
        )}
      </div>

      <div role="tablist" aria-label="Integration type" className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {["", ...KINDS].map((k) => (
          <button key={k || "all"} role="tab" type="button" aria-selected={kind === k} onClick={() => reset(setKind)(k)}
            className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition ${kind === k ? "border-brass bg-brass/10 text-brass" : "border-line text-muted hover:text-ink"}`}>
            {k || "All"} <span className="ml-1 text-xs opacity-70">{tabCount(k)}</span>
          </button>
        ))}
      </div>

      <div id="int-results" className="mt-8 grid scroll-mt-28 gap-8 lg:grid-cols-[15rem_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <fieldset>
            <legend className="text-sm font-semibold text-ink">Sort Integrations By</legend>
            <div className="mt-2 flex flex-wrap gap-x-4 lg:block lg:space-y-1">
              {([["popular", "Most Popular"], ["az", "A to Z"], ["category", "Category"]] as const).map(([v, l]) => (
                <label key={v} className="flex min-h-9 cursor-pointer items-center gap-2 text-sm text-muted">
                  <input type="radio" name="int-sort" checked={sort === v} onChange={() => setSort(v)} className="accent-[var(--color-brass)]" />{l}
                </label>
              ))}
            </div>
          </fieldset>
          <h2 className="mt-6 text-sm font-semibold text-ink">Categories</h2>
          <ul className="mt-2 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible">
            {[{ id: "", name: "All Integrations", n: DIRECTORY.length }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.name, n: categoryCount(c.id) }))].map((c) => (
              <li key={c.id || "all"} className="shrink-0">
                <button type="button" aria-current={category === c.id ? "true" : undefined} onClick={() => reset(setCategory)(c.id)}
                  className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm whitespace-nowrap transition ${category === c.id ? "bg-brass/10 font-semibold text-brass" : "text-muted hover:text-ink"}`}>
                  <span>{c.name}</span><span className="text-xs opacity-70">{c.n}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-ink">{heading}</h2>
            {filtered && <button type="button" onClick={clear} className="min-h-10 text-sm font-semibold text-brass">Clear filters</button>}
          </div>
          <p aria-live="polite" className="mt-1 text-sm text-muted">
            {list.length ? `1 - ${Math.min(limit, list.length)} of ${list.length} integrations by ${ws.length ? "relevance" : sort === "popular" ? "most popular" : sort === "az" ? "name" : "category"}` : "0 integrations"}
          </p>
          {list.length ? (
            <>
              <div className="mt-5 grid gap-4 xl:grid-cols-2">
                {shown.map((d) => (
                  <Link key={d.slug} href={d.href} className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-brass focus-visible:outline-2 focus-visible:outline-[var(--color-brass)]">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brass/10 text-brass"><Ico n={CATEGORIES.find((c) => c.id === d.category)?.icon ?? "grid"} size={28} /></span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-semibold text-ink group-hover:text-brass"><Mark text={d.name} q={q} /></span>
                        <span className="rounded-full border border-line px-2 py-0.5 text-xs font-semibold text-muted">{d.kind}</span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted"><Mark text={d.summary} q={q} /></span>
                      <span className="mt-2 block text-xs text-muted/80">{categoryName(d.category)}</span>
                    </span>
                  </Link>
                ))}
              </div>
              {list.length > limit && <button type="button" onClick={() => setLimit(limit + PAGE)} className={`${ctl} mt-6 px-6 text-sm font-semibold`}>Load more ({list.length - limit} left)</button>}
            </>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-line p-8 text-center">
              <p className="font-semibold text-ink">No integrations match your search.</p>
              <p className="mt-1 text-sm text-muted">Try words like “API”, “CSV”, “Google Maps” or “email”.</p>
              <button type="button" onClick={clear} className={`${ctl} mt-4 px-5 text-sm font-semibold`}>Clear filters</button>
            </div>
          )}
        </div>
      </div>

      <section className="mt-16" aria-labelledby="int-else">
        <h2 id="int-else" className="text-2xl font-bold text-ink">Looking for something else?</h2>
        <div className="mt-5 grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {strip.map((s) => (
            <Link key={s.title} href={s.href} className="flex flex-col gap-1 border-b border-line bg-surface p-5 transition hover:bg-surface-2 sm:border-r lg:border-b-0 [&:last-child]:border-r-0">
              <span className="text-brass"><Ico n={s.icon} /></span>
              <span className="mt-1 font-semibold text-ink">{s.title}</span>
              <span className="text-sm text-muted">{s.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 text-center" aria-labelledby="int-az">
        <h2 id="int-az" className="text-2xl font-bold text-ink">Integrations by title</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {LETTERS.map((l) => hasLetter(l)
            ? <button key={l} type="button" aria-pressed={letter === l} onClick={() => { reset(setLetter)(letter === l ? "" : l); jump(); }} className={`grid h-10 min-w-10 place-items-center rounded-lg border px-2 text-sm font-semibold ${letter === l ? "border-brass bg-brass text-white" : "border-line text-ink hover:border-brass"}`}>{l}</button>
            : <span key={l} aria-hidden="true" className="grid h-10 min-w-10 place-items-center rounded-lg px-2 text-sm text-muted/40">{l}</span>)}
        </div>
      </section>

      <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
        <LinkList title="Top searches" items={tops.map((t) => ({ label: `${t} integrations`, onClick: () => { setQ(t); setCategory(""); setLetter(""); setKind(""); setLimit(PAGE); jump(); } }))} />
        <LinkList title="Popular integrations" items={POPULAR.map((p) => ({ label: p.name, href: p.href }))} />
        <LinkList title="Top integrations by category" items={CATEGORIES.map((c) => ({ label: c.name, onClick: () => { setCategory(c.id); setQ(""); setLetter(""); setKind(""); setLimit(PAGE); jump(); } }))} />
      </div>
    </div>
  );
}
