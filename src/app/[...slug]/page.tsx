import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_SLUGS, MdLegal } from "@/components/md/MdLegal";
import { HeroMockup } from "@/components/HeroMockup";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pages, pageByPath, pagesInCategory, categories, boardArticlePaths, hallOfFameArticlePaths } from "@/content/pages";
import { publicPath } from "@/content/urls";
import { verified } from "@/content/verified";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";
import type { CategoryKey, PageDef } from "@/content/types";
import { Hero, Container, CardGrid, RelatedLinks, CTA, FaqList, SectionHeader, Check, Arrow, btnPrimary, btnGhost } from "@/components/ui";
import { toTitleCase } from "@/lib/text";
import { ContactForm, NewsletterForm } from "@/components/Forms";


export function generateStaticParams() {
  return pages.filter((p) => p.path !== "/" && p.path !== "/site-map").map((p) => ({ slug: p.path.slice(1).split("/") }));
}

const resolve = async (params: Promise<{ slug: string[] }>) => {
  const { slug } = await params;
  return pageByPath.get("/" + slug.join("/"));
};

const verifiedFor = (p: PageDef) => verified.find((v) => v.path === p.path);

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const p = await resolve(params);
  if (!p) return {};
  const v = verifiedFor(p);
  const title = v ? v.name : p.title;
  const description = v ? v.summary : p.description;
  const indexable = p.status !== "pending" || !!v;
  return {
    title,
    description,
    alternates: { canonical: publicPath(p.path) },
    robots: indexable ? undefined : { index: false, follow: true },
    openGraph: { title, description, url: publicPath(p.path), type: p.kind === "article" ? "article" : "website" },
  };
}

function trail(p: PageDef) {
  const t = [{ label: "Home", href: "/" }];
  const hub = categories[p.category].hub;
  if (hub !== p.path && p.category !== "main") t.push({ label: pageByPath.get(hub)?.title ?? categories[p.category].label, href: hub });
  t.push({ label: p.title, href: p.path });
  return t;
}

function Body({ p }: { p: PageDef }) {
  const v = verifiedFor(p);
  if (v) {
    return (
      <article className="grid gap-10 lg:grid-cols-[18rem_1fr]">
        {v.image && <Image src={v.image} alt={`Portrait of ${v.name}`} width={576} height={720} className="h-auto w-full rounded-2xl border border-line object-cover shadow-[var(--shadow-card)]" />}
        <div className="glass prose-lead max-w-3xl rounded-2xl p-6 text-lg text-muted sm:p-8">
          {(v.role || v.organisation) && <p className="font-medium text-ink">{[v.role, v.organisation].filter(Boolean).join(", ")}</p>}
          {v.body.map((b, i) => <p key={i}>{b}</p>)}
          <p className="text-sm text-muted">Source: <a href={v.source} className="underline" rel="noopener">{v.source}</a></p>
        </div>
      </article>
    );
  }
  const showToc = p.sections.length >= 4;
  const panel = "glass rounded-2xl p-5 sm:p-8";
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-12">
      <article className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-2">
        {p.sections.map((s, idx) => {
          const highlight = /experiment|takeaway/i.test(s.heading);
          return (
            <section key={s.heading} id={anchor(s.heading)} className={`reveal scroll-mt-28 ${idx === 0 ? panel : highlight ? "glass-accent rounded-2xl p-5 sm:p-8" : "px-1 sm:px-2"}`}>
              <h2 className="mb-3 flex items-center gap-3 font-display text-xl font-bold tracking-tight text-ink sm:mb-4 sm:text-2xl md:text-3xl">
                <span aria-hidden className="sec-bar h-6 w-1 shrink-0 rounded-full bg-gradient-to-b from-brass to-brass/10" />
                {toTitleCase(s.heading)}
              </h2>
              <div className="prose-lead text-base leading-relaxed text-muted sm:text-lg">
                {s.body.map((b, i) => <p key={i}>{b}</p>)}
              </div>
              {s.bullets && (
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {s.bullets.map((b, i) => (
                    <li key={b} className={`chip-item dz-border flex items-start gap-3 rounded-xl border border-line bg-surface-2/70 p-4 text-sm font-medium text-ink/85 ${i === s.bullets!.length - 1 && s.bullets!.length % 2 ? "sm:col-span-2" : ""}`}>
                      <Check className="mt-0.5 h-5 w-5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </article>
      <aside>
        <div className="glass sticky top-24 space-y-6 rounded-2xl p-6">
          <div className="border-b border-line pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brass">{categories[p.category].label}</span>
            <p className="mt-1 font-display text-lg font-bold text-ink">{toTitleCase(p.title)}</p>
            {p.kind === "article" && <p className="mt-1 text-sm text-muted">{readMinutes(p)} Min Read • {p.sections.length} Sections</p>}
          </div>
          {showToc && (
            <nav aria-label="On this page">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">On This Page</p>
              <ol className="mt-3 space-y-0.5 border-l border-line text-sm">
                {p.sections.map((s) => (
                  <li key={s.heading}><a href={`#${anchor(s.heading)}`} className="toc-link text-muted">{toTitleCase(s.heading)}</a></li>
                ))}
              </ol>
            </nav>
          )}
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-muted"><span>Edition</span><span className="font-semibold text-brass">19 Nov 2026</span></div>
            <div className="flex items-center justify-between text-muted"><span>Venue</span><span className="font-semibold text-brass">The Circle, Zurich</span></div>
          </div>
          <Link href="/stay-informed" className={`${btnPrimary} w-full justify-center`}>
            Stay Informed <Arrow />
          </Link>
          {categories[p.category].hub !== p.path && (
            <Link href={categories[p.category].hub} className={`${btnGhost} w-full justify-center`}>
              All {categories[p.category].label}
            </Link>
          )}
        </div>
      </aside>
    </div>
  );
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const readMinutes = (p: PageDef) => Math.max(2, Math.round(p.sections.reduce((n, s) => n + [...s.body, ...(s.bullets ?? [])].join(" ").split(/\s+/).length, 0) / 200));

/** The section a page is the overview page for (e.g. /about is the Company overview), if any. */
const sectionOf = (p: PageDef): CategoryKey | undefined =>
  (Object.keys(categories) as CategoryKey[]).find((k) => categories[k].hub === p.path) ?? (p.kind === "hub" ? (p.category as CategoryKey) : undefined);

function HubListing({ p, category }: { p: PageDef; category: CategoryKey }) {
  // Hub lists the other pages of its section (board hub also lists hall-of-fame items, etc.)
  const items = pagesInCategory(category).filter((x) => x.path !== p.path && (p.path === "/hall-of-fame" ? hallOfFameArticlePaths.has(x.path) : p.path === "/board-members" ? boardArticlePaths.has(x.path) : true));
  const pending = items.filter((x) => x.status === "pending" && !verifiedFor(x));
  const live = items.filter((x) => !pending.includes(x));
  return (
    <>
      {live.length > 0 && <CardGrid items={live} numbered />}
      {pending.length > 0 && (
        <div className="glass reveal mt-10 rounded-2xl border-dashed p-6 sm:p-8">
          <h2 className="font-display text-2xl text-ink">Awaiting Verification</h2>
          <p className="mt-2 max-w-2xl text-muted">
            {pending.length} {categories[p.category].label.toLowerCase()} entries are reserved for verified content. LEAD27 does not publish unconfirmed names, photos, logos or details.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {pending.map((x) => <li key={x.path}><Link href={x.path} className="chip-item inline-block rounded-full border border-line bg-surface-2/60 px-3 py-1 text-sm text-muted hover:text-brass">{toTitleCase(x.title)}</Link></li>)}
          </ul>
        </div>
      )}
    </>
  );
}

function SiteMapListing() {
  const groups = Object.entries(categories) as [CategoryKey, (typeof categories)[CategoryKey]][];
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {groups.map(([k, c]) => (
        <section key={k}>
          <h2 className="font-display text-xl text-ink">{c.label}</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {pagesInCategory(k).map((x) => <li key={x.path}><Link href={x.path} className="text-muted transition-colors hover:text-brass">{x.title}</Link></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default async function Page({ params }: PageProps<"/[...slug]">) {
  const p = await resolve(params);
  if (!p) notFound();
  const v = verifiedFor(p);
  const crumbs = trail(p);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + publicPath(c.href) })),
    },
    p.kind === "article" ? { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, publisher: { "@type": "Organization", name: "LEAD27" }, mainEntityOfPage: site.url + publicPath(p.path) } : null,
    p.path === "/frequently-asked-questions" ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) } : null,
  ].filter(Boolean);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        eyebrow={p.eyebrow}
        title={v ? v.name : p.title}
        intro={v ? v.summary : p.intro}
        status={v ? "official" : p.status}
        trail={crumbs}
        mockup={v ? undefined : <HeroMockup p={p} minutes={readMinutes(p)} kids={pagesInCategory(p.category).filter((x) => x.path !== p.path).map((x) => ({ title: x.title, path: x.path }))} />}
        badges={p.kind === "article" ? [`${readMinutes(p)} min read`, `${p.sections.length} sections`] : p.kind === "hub" ? [`${pagesInCategory(p.category).length - 1} pages`] : []}
        primary={p.path === "/contact" ? { label: "Send A Message", href: "#contact-form" } : p.path === "/stay-informed" ? { label: "Subscribe", href: "#subscribe" } : { label: "Stay Informed", href: "/stay-informed" }}
        secondary={categories[p.category].hub !== p.path && p.category !== "main" ? { label: `All ${categories[p.category].label}`, href: categories[p.category].hub } : { label: "Contact LEAD27", href: "/contact" }}
      />
      <section className="relative py-10 sm:py-14 md:py-20">
        <Container>
          {p.path === "/contact" && <div id="contact-form" className="glass mb-10 max-w-3xl scroll-mt-28 rounded-2xl p-5 sm:p-8"><ContactForm /></div>}
          {p.path === "/stay-informed" && <div id="subscribe" className="glass mb-10 max-w-xl scroll-mt-28 rounded-2xl p-5 sm:p-8"><NewsletterForm /></div>}
          {p.path === "/frequently-asked-questions" && (
            <div className="mx-auto mb-10 w-full max-w-3xl sm:mb-14">
              <SectionHeader badge="Page FAQs" title="Frequently Asked Questions" subtitle="Answers based only on confirmed LEAD27 information." />
              <div className="mt-8 sm:mt-12"><FaqList items={faqs} /></div>
            </div>
          )}
          {p.path === "/site-map" && <SiteMapListing />}
          {p.sections.length > 0 && (LEGAL_SLUGS[p.path] ? <MdLegal slug={LEGAL_SLUGS[p.path]}><Body p={p} /></MdLegal> : <Body p={p} />)}
          {(() => {
            const sec = p.path === "/site-map" ? undefined : sectionOf(p);
            return sec ? (
              <div className={p.sections.length ? "mt-16 sm:mt-24" : ""}>
                {p.sections.length > 0 && <div aria-hidden className="section-divider mb-16 sm:mb-24" />}
                <div className="mb-8 sm:mb-10"><SectionHeader badge={categories[sec].label} title={`Explore ${categories[sec].label}`} subtitle="Every page in this section, in one place." /></div>
                <HubListing p={p} category={sec} />
              </div>
            ) : null;
          })()}
        </Container>
      </section>
      <RelatedLinks paths={p.related} />
      <CTA />
    </>
  );
}
