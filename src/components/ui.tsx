import Link from "next/link";
import type { PageDef } from "@/content/types";
import { pageByPath } from "@/content/pages";
import { themes } from "@/content/site";
import type { Faq } from "@/content/faq";
import { FaqAccordion } from "@/components/FaqAccordion";
import { toTitleCase } from "@/lib/text";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1564px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

const Chevron = () => (
  <svg aria-hidden viewBox="0 0 20 20" className="mx-1 h-4 w-4 text-slate-400" fill="currentColor"><path d="M7.3 14.7a1 1 0 0 1 0-1.4L10.6 10 7.3 6.7a1 1 0 0 1 1.4-1.4l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4 0Z" /></svg>
);
export const Check = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={`${className} shrink-0 text-brass`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></svg>
);
export const Arrow = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export function Breadcrumbs({ trail }: { trail: { label: string; href: string }[] }) {
  const rest = trail.filter((t) => t.href !== "/");
  return (
    <nav aria-label="Breadcrumb" className="flex">
      <ol className="inline-flex flex-wrap items-center gap-y-1 text-sm font-medium">
        <li className="inline-flex items-center">
          <Link href="/" className="inline-flex items-center text-slate-300 transition-colors hover:text-brass-light">
            <svg aria-hidden viewBox="0 0 20 20" className="mr-2 h-4 w-4" fill="currentColor"><path d="M10.7 2.3a1 1 0 0 0-1.4 0l-7 7A1 1 0 0 0 3 11h1v6a1 1 0 0 0 1 1h3v-4h4v4h3a1 1 0 0 0 1-1v-6h1a1 1 0 0 0 .7-1.7l-7-7Z" /></svg>
            Home
          </Link>
        </li>
        {rest.map((t, i) => (
          <li key={t.href} className="flex items-center">
            <Chevron />
            {i === rest.length - 1 ? (
              <span aria-current="page" className="ml-1 text-brass-light">{toTitleCase(t.label)}</span>
            ) : (
              <Link href={t.href} className="ml-1 text-slate-300 transition-colors hover:text-brass-light">{toTitleCase(t.label)}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StatusBadge({ status }: { status: PageDef["status"] }) {
  const map = {
    official: ["Official Information", "text-brass-light"],
    editorial: ["Editorial", "text-slate-200"],
    pending: ["Verification Pending", "text-[#fca5a5]"],
  } as const;
  const [label, cls] = map[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs backdrop-blur-md sm:text-sm ${cls}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {toTitleCase(label)}
    </span>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${dark ? "border-brass-light/30 bg-brass/15 text-brass-light" : "border-brass/20 bg-brass/10 text-brass"}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {typeof children === "string" ? toTitleCase(children) : children}
    </span>
  );
}

type Action = { label: string; href: string };

export function Hero({ eyebrow, title, intro, status, trail, badges = [], primary, secondary, children, mockup }: { eyebrow: string; title: string; intro: string; status?: PageDef["status"]; trail?: { label: string; href: string }[]; badges?: string[]; primary?: Action; secondary?: Action; children?: React.ReactNode; mockup?: React.ReactNode }) {
  return (
    <section className="relative flex items-center overflow-hidden bg-slate-950 py-10 text-white sm:min-h-[460px] sm:py-16 md:min-h-[500px] md:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(37,99,235,0.45),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(138,184,252,0.18),transparent_50%)]" />
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-24 -top-24 h-[28rem] w-[28rem]">
          <div className="tension-orb inset-0 h-full w-full" />
          <div className="tension-orb rev left-16 top-10 h-80 w-80" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent via-60% to-slate-950/30" />
      </div>
      <Container className="relative z-10 w-full">
        {trail && <div className="mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:mb-6"><Breadcrumbs trail={trail} /></div>}
        <div className={mockup ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}>
        <div className="fade-up max-w-3xl space-y-4 sm:space-y-6">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white text-balance sm:text-4xl md:text-5xl">{toTitleCase(title)}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg md:text-xl">{intro}</p>
          {(status || badges.length > 0) && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {status && <StatusBadge status={status} />}
              {badges.map((b) => (
                <span key={b} className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur-md sm:text-sm">
                  <Check className="h-4 w-4" />
                  {toTitleCase(b)}
                </span>
              ))}
            </div>
          )}
          {(primary || secondary) && (
            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              {primary && (
                <Link href={primary.href} className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brass/25 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-brass/40 sm:px-8 sm:py-3.5 sm:text-base">
                  {toTitleCase(primary.label)}
                  <Arrow />
                </Link>
              )}
              {secondary && (
                <Link href={secondary.href} className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition duration-300 hover:border-brass-light/60 hover:text-white sm:px-8 sm:py-3.5 sm:text-base">
                  {toTitleCase(secondary.label)}
                </Link>
              )}
            </div>
          )}
          {children}
        </div>
        {mockup && <div className="fade-up hidden md:block">{mockup}</div>}
        </div>
      </Container>
    </section>
  );
}

export function SectionHeader({ badge, title, subtitle }: { badge?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {badge && <Eyebrow>{badge}</Eyebrow>}
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">{toTitleCase(title)}</h2>
      {subtitle && <p className="mt-3 text-base text-slate-600 sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function PageCard({ p, index }: { p: PageDef; index?: number }) {
  return (
    <Link href={p.path} className="card-lift glass-panel group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brass">
        <span>{p.eyebrow}</span>
        {index !== undefined && <span className="font-display text-base text-slate-300 group-hover:text-brass">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-brass">{toTitleCase(p.title)}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.intro}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brass">
        {p.status === "pending" ? "Verification Pending" : "Read More"}
        <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function CardGrid({ items, numbered = false }: { items: PageDef[]; numbered?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => <li key={p.path}><PageCard p={p} index={numbered ? i : undefined} /></li>)}
    </ul>
  );
}

export function ThemeCards() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {themes.map((t, i) => (
        <li key={t.key}>
          <Link href={t.path} className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-8">
            <span className="font-display text-6xl text-paper-2 transition group-hover:text-brass-light">0{i + 1}</span>
            <h3 className="mt-4 font-display text-2xl">
              {t.poleA} <span className="text-brass">vs.</span> {t.poleB}
            </h3>
            <p className="mt-3 text-sm text-muted">{t.short}</p>
            <span className="mt-auto pt-6 text-sm font-medium">Explore The Theme →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RelatedLinks({ paths }: { paths: string[] }) {
  const items = paths.map((p) => pageByPath.get(p)).filter((p): p is PageDef => !!p);
  if (!items.length) return null;
  return (
    <section aria-labelledby="related" className="bg-slate-50 py-10 sm:py-12">
      <Container>
        <h2 id="related" className="mb-4 font-display text-xl font-bold text-slate-900 sm:mb-6 sm:text-2xl">Continue Exploring</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.path}>
              <Link href={p.path} className="glass-panel group flex h-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-brass/50">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-brass">{toTitleCase(p.title)}</h3>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-500">{p.description}</p>
                </div>
                <Arrow className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brass" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function CTA({ title = "Stay Close To The Conversation", text = "Receive official LEAD27 announcements, including future edition dates once they are confirmed.", href = "/stay-informed", label = "Stay Informed", secondaryHref = "/contact", secondaryLabel = "Contact us" }: { title?: string; text?: string; href?: string; label?: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="px-4 py-8 sm:py-10 md:py-14">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-brass to-blue-700 text-white shadow-2xl shadow-brass/20">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-brass-light/30 blur-2xl" />
        </div>
        <div className="relative z-10 px-5 py-8 text-center sm:py-10 md:px-12 md:py-14">
          <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">LEAD27 Updates</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-5xl">{toTitleCase(title)}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-50 sm:mt-6 sm:text-base md:text-xl">{text}</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row">
            <Link href={href} className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition duration-300 hover:scale-105 hover:bg-blue-50">
              {toTitleCase(label)}
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryHref && (
              <Link href={secondaryHref} className="rounded-full border border-white/30 bg-blue-800/50 px-8 py-4 font-semibold transition duration-300 hover:scale-105 hover:bg-blue-800/80">
                {secondaryLabel && toTitleCase(secondaryLabel)}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return <FaqAccordion items={items} />;
}
