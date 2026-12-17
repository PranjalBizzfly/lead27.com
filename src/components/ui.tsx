import Link from "next/link";
import type { PageDef } from "@/content/types";
import { pageByPath } from "@/content/pages";
import { publicPath } from "@/content/urls";
import { themes } from "@/content/site";
import type { Faq } from "@/content/faq";
import { FaqAccordion } from "@/components/FaqAccordion";
import { toTitleCase } from "@/lib/text";
import { TypedText } from "@/components/TypedText";
import { FxLayer } from "@/components/fx/FxLayer";

// Inner-page building blocks. All colours come from theme tokens (globals.css), so every block
// follows html[data-theme] (dark by default, light via the header toggle).

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1564px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

const Chevron = () => (
  <svg aria-hidden viewBox="0 0 20 20" className="mx-1 h-4 w-4 text-muted/70" fill="currentColor"><path d="M7.3 14.7a1 1 0 0 1 0-1.4L10.6 10 7.3 6.7a1 1 0 0 1 1.4-1.4l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4 0Z" /></svg>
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
    <nav aria-label="Breadcrumb" className="flex min-w-0">
      <ol className="inline-flex min-w-0 flex-wrap items-center gap-y-1 text-sm font-medium">
        <li className="inline-flex items-center">
          <Link href="/" className="inline-flex items-center text-muted transition-colors hover:text-brass">
            <svg aria-hidden viewBox="0 0 20 20" className="mr-2 h-4 w-4" fill="currentColor"><path d="M10.7 2.3a1 1 0 0 0-1.4 0l-7 7A1 1 0 0 0 3 11h1v6a1 1 0 0 0 1 1h3v-4h4v4h3a1 1 0 0 0 1-1v-6h1a1 1 0 0 0 .7-1.7l-7-7Z" /></svg>
            Home
          </Link>
        </li>
        {rest.map((t, i) => (
          <li key={t.href} className="flex min-w-0 items-center">
            <Chevron />
            {i === rest.length - 1 ? (
              <span aria-current="page" className="ml-1 truncate text-brass">{toTitleCase(t.label)}</span>
            ) : (
              <Link href={publicPath(t.href)} className="ml-1 text-muted transition-colors hover:text-brass">{toTitleCase(t.label)}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const pill = "inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs backdrop-blur-md sm:text-sm";

export function StatusBadge({ status }: { status: PageDef["status"] }) {
  const map = {
    official: ["Official Information", "text-brass"],
    editorial: ["Editorial", "text-ink/80"],
    pending: ["Verification Pending", "text-signal"],
  } as const;
  const [label, cls] = map[status];
  return (
    <span className={`${pill} ${cls}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {toTitleCase(label)}
    </span>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brass/25 bg-brass/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brass">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
      {typeof children === "string" ? toTitleCase(children) : children}
    </span>
  );
}

type Action = { label: string; href: string };

export const btnPrimary = "btn-magnetic group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.7),inset_0_1px_0_rgb(255_255_255/0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-accent-hover sm:px-7 sm:py-3.5 sm:text-base";
export const btnGhost = "inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-6 py-3 text-sm font-semibold text-ink backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-brass/50 hover:text-brass sm:px-7 sm:py-3.5 sm:text-base";

export function Hero({ eyebrow, title, intro, status, trail, badges = [], primary, secondary, children, mockup, compact = false }: { compact?: boolean; eyebrow: string; title: string; intro: string; status?: PageDef["status"]; trail?: { label: string; href: string }[]; badges?: string[]; primary?: Action; secondary?: Action; children?: React.ReactNode; mockup?: React.ReactNode }) {
  return (
    <section data-dz-pause className={compact ? "inner-hero relative flex items-center overflow-hidden py-8 sm:py-12" : "inner-hero relative flex items-center overflow-hidden py-10 sm:min-h-[460px] sm:py-16 md:min-h-[520px] md:py-20"}>
      <FxLayer />
      <div aria-hidden className="hero-depth">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-plane" />
        <div className="par-slow absolute inset-0"><div className="hero-glow g1 opacity-70" /></div>
        <div className="par-mid absolute inset-0"><div className="hero-glow g2" /></div>
        <div className="par-mid absolute -right-24 -top-24 hidden h-[28rem] w-[28rem] sm:block">
          <div className="tension-orb inset-0 h-full w-full opacity-60" />
          <div className="tension-orb rev left-16 top-10 h-80 w-80 opacity-60" />
        </div>
        <div className="par-fast absolute inset-0 hidden sm:block">
          <i className="hero-dot left-[12%] top-[22%]" />
          <i className="hero-dot d2 left-[46%] top-[14%]" />
          <i className="hero-dot d3 left-[62%] top-[70%]" />
        </div>
      </div>
      <Container className="relative z-10 w-full">
        {trail && <div className="mb-5 sm:mb-7"><Breadcrumbs trail={trail} /></div>}
        <div className={mockup ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" : ""}>
          <div className="hero-copy fade-up min-w-0 max-w-3xl space-y-4 sm:space-y-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-4xl md:text-5xl xl:text-[3.5rem]"><TypedText text={toTitleCase(title)} /></h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">{intro}</p>
            {(status || badges.length > 0) && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {status && <StatusBadge status={status} />}
                {badges.map((b) => (
                  <span key={b} className={`${pill} text-ink/85`}>
                    <Check className="h-4 w-4" />
                    {toTitleCase(b)}
                  </span>
                ))}
              </div>
            )}
            {(primary || secondary) && (
              <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
                {primary && (
                  <Link href={publicPath(primary.href)} className={btnPrimary}>
                    {toTitleCase(primary.label)}
                    <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
                {secondary && <Link href={publicPath(secondary.href)} className={btnGhost}>{toTitleCase(secondary.label)}</Link>}
              </div>
            )}
            {children}
          </div>
          {mockup && <div className="fade-up hidden md:block [perspective:1400px]">{mockup}</div>}
        </div>
      </Container>
    </section>
  );
}

export function SectionHeader({ badge, title, subtitle }: { badge?: string; title: string; subtitle?: string }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      {badge && <Eyebrow>{badge}</Eyebrow>}
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink text-balance sm:text-3xl md:text-4xl">{toTitleCase(title)}</h2>
      {subtitle && <p className="mt-3 text-base text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function PageCard({ p, index }: { p: PageDef; index?: number }) {
  return (
    <Link href={publicPath(p.path)} className="card-lift dz-tilt glass group flex h-full flex-col rounded-2xl p-6">
      <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider text-brass">
        <span className="truncate">{toTitleCase(p.eyebrow)}</span>
        {index !== undefined && <span className="font-display text-base text-muted/60 transition-colors group-hover:text-brass">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brass">{toTitleCase(p.title)}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.intro}</p>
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
      {items.map((p, i) => <li key={p.path} className="reveal dz-persp"><PageCard p={p} index={numbered ? i : undefined} /></li>)}
    </ul>
  );
}

export function ThemeCards() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {themes.map((t, i) => (
        <li key={t.key} className="reveal dz-persp">
          <Link href={publicPath(t.path)} className="card-lift dz-tilt glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-8">
            <span className="font-display text-6xl text-muted/30 transition group-hover:text-brass">0{i + 1}</span>
            <h3 className="mt-4 font-display text-2xl text-ink">
              {t.poleA} <span className="text-brass">vs.</span> {t.poleB}
            </h3>
            <p className="mt-3 text-sm text-muted">{t.short}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-brass">Explore The Theme <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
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
    <section aria-labelledby="related" className="band-alt py-12 sm:py-16">
      <Container>
        <div className="reveal mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <h2 id="related" className="font-display text-xl font-bold text-ink sm:text-2xl">Continue Exploring</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.path} className="reveal dz-persp">
              <Link href={publicPath(p.path)} className="card-lift dz-tilt glass group flex h-full items-center justify-between gap-4 rounded-xl p-5">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-ink transition-colors group-hover:text-brass">{toTitleCase(p.title)}</h3>
                  <p className="mt-1 line-clamp-1 text-xs text-muted">{p.description}</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition group-hover:border-brass/50 group-hover:text-brass">
                  <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function CTA({ title = "Stay Close To The Conversation", text = "Receive official LEAD27 announcements, including future edition dates once they are confirmed.", href = "/stay-informed", label = "Stay Informed", secondaryHref = "/contact", secondaryLabel = "Contact Us", eyebrow = "LEAD27 Updates" }: { eyebrow?: string; title?: string; text?: string; href?: string; label?: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8">
      <div className="glass-accent reveal relative mx-auto max-w-[1500px] overflow-hidden rounded-3xl">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brass/20 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
        </div>
        <div className="relative z-10 grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 md:grid-cols-[1.4fr_1fr] md:px-14">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink text-balance sm:text-3xl md:text-4xl">{toTitleCase(title)}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base md:text-lg">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <Link href={publicPath(href)} className={`${btnPrimary} justify-center`}>
              {toTitleCase(label)}
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryHref && (
              <Link href={publicPath(secondaryHref)} className={`${btnGhost} justify-center`}>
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
