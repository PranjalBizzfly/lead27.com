// Right-hand hero visual for inner pages. Every mockup is built only from the page's own data
// (title, section headings, child pages, verified event facts), so it never invents claims.
import type { PageDef } from "@/content/types";
import { site } from "@/content/site";
import { toTitleCase } from "@/lib/text";

type Child = { title: string; path: string };

const ACCENTS: Record<string, [string, string]> = {
  themes: ["#8b5cf6", "#c4b5fd"],
  performance: ["#f59e0b", "#fcd34d"],
  transformation: ["#10b981", "#6ee7b7"],
  humanMachine: ["#06b6d4", "#67e8f9"],
  platform: ["#14b8a6", "#5eead4"],
  deals: ["#f43f5e", "#fda4af"],
  trust: ["#22c55e", "#86efac"],
  policies: ["#94a3b8", "#cbd5e1"],
  integrity: ["#f97316", "#fdba74"],
};
const accentFor = (p: PageDef): [string, string] => ACCENTS[p.category] ?? ["#2563eb", "#8ab8fc"];

function Frame({ p, url, children, badge }: { p: PageDef; url: string; children: React.ReactNode; badge?: string }) {
  const [a, b] = accentFor(p);
  return (
    <div className="mk-layer relative mx-auto w-full max-w-[560px] [perspective:1400px]">
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] opacity-60 blur-3xl" style={{ background: `radial-gradient(60% 60% at 60% 40%, ${a}55, transparent 70%)` }} />
      <div className="mockup-float"><div className="mockup-frame mockup-tilt relative rounded-3xl p-4 shadow-[0_40px_90px_-30px_rgba(2,6,23,0.75)] backdrop-blur-xl sm:p-5">
        <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${a}aa, transparent)` }} />
        <div className="mb-4 flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-3 w-3 rounded-full bg-red-400/90" />
            <i className="h-3 w-3 rounded-full bg-amber-400/90" />
            <i className="h-3 w-3 rounded-full bg-emerald-400/90" />
          </span>
          <span className="truncate rounded-md mk-inset mk-muted px-2.5 py-1 font-mono text-[11px]">{url}</span>
          {badge && (
            <span className="ml-auto shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold" style={{ borderColor: `${a}66`, color: b, background: `${a}1f` }}>
              {badge}
            </span>
          )}
        </div>
        {children}
      </div></div>
    </div>
  );
}

function Chip({ p, children, className = "" }: { p: PageDef; children: React.ReactNode; className?: string }) {
  const [a, b] = accentFor(p);
  return (
    <span className={`mk-chip absolute z-10 hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-lg backdrop-blur-md sm:inline-flex ${className}`} style={{ borderColor: `${a}66`, color: b, background: "color-mix(in srgb, var(--color-surface) 90%, transparent)" }}>
      <i aria-hidden className="h-2 w-2 rounded-full" style={{ background: a }} />
      {children}
    </span>
  );
}

/** Article: outline of the page's real sections with a reading-progress bar. */
function Outline({ p, minutes }: { p: PageDef; minutes: number }) {
  const [a, b] = accentFor(p);
  const heads = p.sections.map((s) => s.heading).filter(Boolean).slice(0, 5);
  const vs = p.title.match(/^(.+?)\s+(?:Vs\.?|vs\.?|Versus|And)\s+(.+)$/);
  return (
    <>
      <div className="rounded-2xl border border-[var(--mk-line)] p-4" style={{ background: `linear-gradient(135deg, ${a}2e, transparent 75%)` }}>
        <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: b }}>{toTitleCase(p.eyebrow)}</p>
        <p className="mt-1.5 font-display text-lg font-extrabold leading-snug mk-text">{toTitleCase(p.title)}</p>
        {vs ? (
          <div className="mt-4">
            <div className="flex justify-between text-[11px] font-semibold mk-muted">
              <span>{toTitleCase(vs[1])}</span>
              <span>{toTitleCase(vs[2])}</span>
            </div>
            <div className="relative mt-2 h-2 rounded-full bg-[var(--mk-line)]">
              <div className="absolute inset-y-0 left-0 w-1/2 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
              <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--mk-text)] bg-[var(--color-surface)] shadow" />
            </div>
          </div>
        ) : (
          <div className="mt-4 flex items-center gap-3 text-[11px] mk-muted">
            <span>{minutes} Min Read</span>
            <div className="h-1.5 flex-1 rounded-full bg-[var(--mk-line)]">
              <div className="h-full w-2/5 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
            </div>
          </div>
        )}
      </div>
      <ul className="mt-3 space-y-2">
        {heads.map((h, i) => (
          <li key={h + i} className="flex items-center gap-3 rounded-xl mk-inset px-3.5 py-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-bold" style={{ background: `${a}26`, color: b }}>{String(i + 1).padStart(2, "0")}</span>
            <span className="truncate text-[13px] font-semibold mk-text">{toTitleCase(h)}</span>
            {i === 0 && <span className="ml-auto h-2 w-2 shrink-0 rounded-full" style={{ background: a, boxShadow: `0 0 10px ${a}` }} />}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Hub: tiles of the real pages inside this section. */
function Tiles({ p, kids }: { p: PageDef; kids: Child[] }) {
  const [a, b] = accentFor(p);
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        {kids.slice(0, 6).map((k, i) => (
          <div key={k.path} className="rounded-xl mk-inset p-3">
            <span className="block h-1.5 w-8 rounded-full" style={{ background: i % 2 ? b : a, opacity: 0.9 }} />
            <p className="mt-2.5 line-clamp-2 text-[12.5px] font-semibold leading-snug mk-text">{toTitleCase(k.title)}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl mk-inset px-3.5 py-2.5 text-[12px] mk-muted">
        <span>{kids.length} Pages In This Section</span>
        <span className="font-semibold" style={{ color: b }}>Explore →</span>
      </div>
    </>
  );
}

/** Event facts that are verified in site.ts. */
function Ticket({ p }: { p: PageDef }) {
  const ev = site.edition2026;
  const [a, b] = accentFor(p);
  const rows = [["Date", ev.date], ["Venue", ev.venue], ["City", `${ev.city}, ${ev.country}`]];
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--mk-line)]" style={{ background: `linear-gradient(135deg, ${a}38, transparent 80%)` }}>
      <div className="p-5">
        <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: b }}>LEAD27 2026</p>
        <p className="mt-1 font-display text-2xl font-extrabold mk-text">Navigate Through Tensions</p>
      </div>
      <div className="border-t border-dashed border-[var(--mk-line)] p-5">
        <dl className="grid gap-3">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 text-sm">
              <dt className="mk-muted">{k}</dt>
              <dd className="font-semibold mk-text">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** Contact-style pages: a form preview. */
function FormPreview({ p }: { p: PageDef }) {
  const [a] = accentFor(p);
  return (
    <div className="space-y-3">
      {["Full Name", "Email Address", "Phone Number", "Your Message"].map((l, i) => (
        <div key={l}>
          <p className="mb-1.5 text-[11px] font-semibold mk-muted">{l}</p>
          <div className={`rounded-xl mk-inset ${i === 3 ? "h-16" : "h-10"}`} />
        </div>
      ))}
      <div className="flex h-11 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: a }}>Send Message →</div>
    </div>
  );
}

/** Legal and policy pages: a document with the page's real clause headings. */
function Doc({ p }: { p: PageDef }) {
  const heads = p.sections.map((s) => s.heading).filter(Boolean).slice(0, 4);
  return (
    <div className="rounded-2xl bg-slate-100 p-5 text-slate-900">
      <p className="font-display text-base font-extrabold">{toTitleCase(p.title)}</p>
      <div className="mt-3 space-y-3">
        {heads.map((h, i) => (
          <div key={h + i}>
            <p className="text-[12px] font-bold">{i + 1}. {toTitleCase(h)}</p>
            <div className="mt-1.5 space-y-1" aria-hidden>
              <i className="block h-1.5 w-full rounded bg-slate-300" />
              <i className="block h-1.5 w-4/5 rounded bg-slate-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pending records: an honest placeholder card. */
function Pending({ p }: { p: PageDef }) {
  const [a, b] = accentFor(p);
  return (
    <div className="grid place-items-center rounded-2xl mk-inset border-dashed px-6 py-10 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: `${a}26`, color: b }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
      </span>
      <p className="mt-4 font-display text-lg font-extrabold mk-text">{toTitleCase(p.title)}</p>
      <p className="mt-1.5 max-w-xs text-[13px] mk-muted">Details will be published here once they are confirmed.</p>
    </div>
  );
}

export function HeroMockup({ p, kids, minutes }: { p: PageDef; kids: Child[]; minutes: number }) {
  const url = `lead27.com${p.path}`;
  const event = ["/the-conference", "/venue", "/conference-editions", "/registration", "/zurich"].includes(p.path);
  let body: React.ReactNode;
  let badge = toTitleCase(p.eyebrow);
  if (p.status === "pending" || p.kind === "slot") {
    body = <Pending p={p} />;
    badge = "Coming Soon";
  } else if (event) body = <Ticket p={p} />;
  else if (p.kind === "form" || /contact|enquir|support/.test(p.path)) body = <FormPreview p={p} />;
  else if (p.kind === "legal" || p.category === "policies") body = <Doc p={p} />;
  else if (p.kind === "hub" && kids.length) body = <Tiles p={p} kids={kids} />;
  else body = <Outline p={p} minutes={minutes} />;
  return (
    <div className="dz-tilt relative" data-tilt="9">
      <Frame p={p} url={url} badge={badge}>{body}</Frame>
      <Chip p={p} className="-left-4 bottom-8">{p.sections.length} Sections</Chip>
      <Chip p={p} className="alt -top-3 right-6">{minutes} Min Read</Chip>
    </div>
  );
}
