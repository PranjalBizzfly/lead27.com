import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LEGAL_SLUGS, MdLegal } from "@/components/md/MdLegal";
import { HeroMockup } from "@/components/HeroMockup";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pages, pageByPath, pagesInCategory, categories, boardArticlePaths, hallOfFameArticlePaths } from "@/content/pages";
import { publicPath } from "@/content/urls";
import { verified } from "@/content/verified";
import { faqs } from "@/content/faq";
import { PageFaq } from "@/components/PageFaq";
import { HeroArt, type Variant } from "@/components/variants/HeroArt";
import { ChaptersBody, StoryBody, AgendaBody, FlowBody, TensionGauge, IndexHub, EcosystemMap, ModuleShowcase, Ticker, StatStrip } from "@/components/variants/Variants";
import { site } from "@/content/site";
import type { CategoryKey, PageDef } from "@/content/types";
import { LegalBody } from "@/components/LegalBody";
import { PageMotion } from "@/components/PageMotion";
import { AboutLead27 } from "@/components/AboutLead27";
import { Hero, Container, RelatedLinks, CTA, FaqList, SectionHeader, Check, Arrow, btnPrimary, btnGhost } from "@/components/ui";
import { toTitleCase } from "@/lib/text";
import { ContactForm, NewsletterForm } from "@/components/Forms";
import { ContactSection } from "@/components/ContactSection";
import { DealsHub } from "@/components/landing/DealsHub";
import { OfferDetail } from "@/components/landing/OfferDetail";
import { CAMPAIGN_DEFS } from "@/content/campaigns";
import { defForSlug } from "@/content/offer-slugs";


export function generateStaticParams() {
  return pages.filter((p) => p.path !== "/" && p.path !== "/site-map").map((p) => ({ slug: p.path.slice(1).split("/") }));
}

const resolve = async (params: Promise<{ slug: string[] }>) => {
  const { slug } = await params;
  return pageByPath.get("/" + slug.join("/"));
};

/** The campaign a /live-deals/<slug> page belongs to. Those pages show the offer's real dates, status and terms (OfferDetail). */
const offerDefFor = (p: PageDef) => (p.category === "deals" && p.path.startsWith("/live-deals/") ? defForSlug(p.path.slice("/live-deals/".length), CAMPAIGN_DEFS) : undefined);

const verifiedFor = (p: PageDef) => verified.find((v) => v.path === p.path);

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const p = await resolve(params);
  if (!p) return {};
  const v = verifiedFor(p);
  // /contact shares the word "Contact" with /product/contact, so its tab title says who is being contacted.
  const title = v ? v.name : p.path === "/contact" ? "Contact the Lead27 Team" : offerDefFor(p)?.name ?? p.title;
  const od = offerDefFor(p);
  const description = v ? v.summary : od ? `${od.name}: campaign dates, live or upcoming status, offer details, eligibility and terms.` : p.description;
  const indexable = p.status !== "pending" || !!v;
  return {
    // Product and company pages carry the product brand; the LEAD27 conference pages keep the conference brand.
    title: isConference(p) ? title : { absolute: `${title} | Lead27` },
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

/* Content pages: a topic ticker and real counts (topics, pages, minutes) above a module list + featured panel. */
function Body({ p }: { p: PageDef }) {
  const rich = p.sections.length >= 3 && !verifiedFor(p);
  const kids = pages.filter((x) => x.path.startsWith(p.path + "/")).length;
  return (
    <>
      {rich && (
        <>
          <StatStrip stats={[{ n: p.sections.length, label: "Topics on this page" }, ...(kids ? [{ n: kids, label: "Pages in this section" }] : []), { n: readMinutes(p), label: "Minute read", suffix: " min" }]} />
          <Ticker items={p.sections.map((x) => toTitleCase(x.heading))} />
        </>
      )}
      <BodyInner p={p} />
    </>
  );
}

function BodyInner({ p }: { p: PageDef }) {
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
  const panel = "glass rounded-2xl p-5 sm:p-8";
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-12">
      {p.sections.length >= 3 ? (
        <div className="min-w-0 lg:col-span-2"><ModuleShowcase kicker="Parts of this page" sections={p.sections.map((s, i) => ({ id: anchor(s.heading) + "-" + i, title: toTitleCase(s.heading), body: s.body, bullets: s.bullets }))} /></div>
      ) : (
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
      )}
      <aside>
        <div className="glass sticky top-24 space-y-6 rounded-2xl p-6">
          <div className="border-b border-line pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brass">{categories[p.category].label}</span>
            <p className="mt-1 font-display text-lg font-bold text-ink">{toTitleCase(p.title)}</p>
            {p.kind === "article" && <p className="mt-1 text-sm text-muted">{readMinutes(p)} Min Read</p>}
          </div>
          {isConference(p) && (
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-muted"><span>Edition</span><span className="font-semibold text-brass">{site.edition2026.date.replace("November", "Nov")}</span></div>
              <div className="flex items-center justify-between text-muted"><span>Venue</span><span className="font-semibold text-brass">{site.edition2026.venue}, {site.edition2026.city}</span></div>
            </div>
          )}
          <Link href={publicPath(isConference(p) ? "/stay-informed" : "/contact")} className={`${btnPrimary} w-full justify-center`}>
            {isConference(p) ? "Stay Informed" : "Contact Lead27"} <Arrow />
          </Link>
          {categories[p.category].hub !== p.path && (
            <Link href={publicPath(categories[p.category].hub)} className={`${btnGhost} w-full justify-center`}>
              All {categories[p.category].label}
            </Link>
          )}
        </div>
      </aside>
    </div>
  );
}

/* Pages of the LEAD27 conference (edition facts, newsletter) versus pages about the Lead27 product and company. The conference
   edition date and venue, and the "Stay Informed" newsletter, only belong on the conference pages. */
const CONFERENCE_CATEGORIES = new Set<CategoryKey>(["main", "themes", "performance", "transformation", "human-machine", "speakers", "sessions", "workshops", "community", "partners", "board", "gallery", "insights", "resources", "editorial"]);
const isConference = (p: PageDef) => CONFERENCE_CATEGORIES.has(p.category);

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const readMinutes = (p: PageDef) => Math.max(2, Math.round(p.sections.reduce((n, s) => n + [...s.body, ...(s.bullets ?? [])].join(" ").split(/\s+/).length, 0) / 200));

/** The section a page is the overview page for (e.g. /about is the Company overview), if any. */
const sectionOf = (p: PageDef): CategoryKey | undefined =>
  (Object.keys(categories) as CategoryKey[]).find((k) => categories[k].hub === p.path) ?? (p.kind === "hub" ? (p.category as CategoryKey) : undefined);

/* Each family of pages has its own presentation, chosen from what the page is (not from its colour):
   story = About (scroll-drawn spine), tension = the three tension themes (balance + chapters), agenda = speakers / sessions /
   workshops (expanding rows), flow = platform / company / support / policy pages (connected steps), chapters = long reads
   (sticky chapter rail), index = hub pages (searchable editorial list). Forms, legal and verified-profile pages keep their own. */
const VARIANT_CATS = { tension: ["performance", "transformation", "human-machine"], agenda: ["speakers", "sessions", "workshops"], flow: ["company", "solutions", "learn", "business", "trust", "support", "integrity", "policies", "platform", "deals"] } as Record<string, string[]>;
const variantFor = (p: PageDef): Variant | null => {
  if (p.kind === "hub") return p.path === "/live-deals" ? null : "index";
  if (p.kind !== "article" || verifiedFor(p)) return null;
  if (p.path.startsWith("/about")) return "story";
  if (VARIANT_CATS.tension.includes(p.category)) return "tension";
  if (VARIANT_CATS.agenda.includes(p.category)) return "agenda";
  if (p.category === "platform") return "platform";
  if (p.category === "support" || p.category === "integrity") return "support";
  if (p.category === "trust" || p.category === "policies" || p.category === "learn") return "reading";
  if (VARIANT_CATS.flow.includes(p.category)) return "flow";
  return "chapters";
};
const POLES: Record<string, [string, string]> = { performance: ["Performance", "Possibility"], transformation: ["Transformation", "Capacity"], "human-machine": ["Human", "Machine"] };

function Presented({ p }: { p: PageDef }) {
  const v = variantFor(p);
  if (!v || v === "index" || p.sections.length < 2) return <Body p={p} />;
  const secs = p.sections.map((s, i) => ({ id: anchor(s.heading) + "-" + i, title: toTitleCase(s.heading), body: s.body, bullets: s.bullets }));
  const meta = `${categories[p.category].label} · ${readMinutes(p)} min read`;
  return (
    <div className="mx-auto max-w-6xl">
      {v === "story" && <StoryBody sections={secs} />}
      {v === "agenda" && <div className="mx-auto max-w-4xl"><AgendaBody sections={secs} /></div>}
      {(v === "flow" || v === "platform" || v === "support") && <div className="mx-auto max-w-4xl"><FlowBody sections={secs} /></div>}
      {v === "tension" && <>{POLES[p.category] && <TensionGauge left={POLES[p.category][0]} right={POLES[p.category][1]} />}<ChaptersBody sections={secs} meta={meta} /></>}
      {(v === "chapters" || v === "reading") && <ChaptersBody sections={secs} meta={meta} />}
    </div>
  );
}

function HubListing({ p, category, only }: { p: PageDef; category: CategoryKey; only?: string }) {
  // Hub lists the other pages of its section (board hub also lists hall-of-fame items, etc.)
  const items = pagesInCategory(category).filter((x) => x.path !== p.path && (only ? x.path.startsWith(only) : !(p.path === "/about" && x.path.startsWith("/about/"))) && (p.path === "/hall-of-fame" ? hallOfFameArticlePaths.has(x.path) : p.path === "/board-members" ? boardArticlePaths.has(x.path) : true));
  const pending = items.filter((x) => x.status === "pending" && !verifiedFor(x));
  const live = items.filter((x) => !pending.includes(x));
  return (
    <>
      {live.length > 0 && <IndexHub label={categories[category].label} items={live.map((x) => ({ href: publicPath(x.path), title: toTitleCase(x.title), desc: x.description }))} />}
      {pending.length > 0 && (
        <div className="glass reveal mt-10 rounded-2xl border-dashed p-6 sm:p-8">
          <h2 className="font-display text-2xl text-ink">Awaiting Verification</h2>
          <p className="mt-2 max-w-2xl text-muted">
            {pending.length} {categories[p.category].label.toLowerCase()} entries are reserved for verified content. LEAD27 does not publish unconfirmed names, photos, logos or details.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {pending.map((x) => <li key={x.path}><Link href={publicPath(x.path)} className="chip-item inline-block rounded-full border border-line bg-surface-2/60 px-3 py-1 text-sm text-muted hover:text-brass">{toTitleCase(x.title)}</Link></li>)}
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
            {pagesInCategory(k).map((x) => <li key={x.path}><Link href={publicPath(x.path)} className="text-muted transition-colors hover:text-brass">{x.title}</Link></li>)}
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

  const isDeals = p.path === "/live-deals";
  const offerDef = offerDefFor(p);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + publicPath(c.href) })),
    },
    p.kind === "article" ? { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, publisher: { "@type": "Organization", name: "LEAD27" }, mainEntityOfPage: site.url + publicPath(p.path) } : null,
    p.path === "/frequently-asked-questions" ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) } : null,
  ].filter(Boolean);

  if (offerDef) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd.filter((j) => (j as { "@type": string })["@type"] !== "Article")) }} />
        <Suspense fallback={null}><OfferDetail defId={offerDef.id} /></Suspense>
        <PageFaq path={p.path} />
      </>
    );
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        compact={isDeals}
        eyebrow={p.eyebrow}
        title={v ? v.name : p.title}
        intro={isDeals ? "Current offers first, then what is coming up. Every offer here comes from the Lead27 team." : v ? v.summary : p.intro}
        status={v ? "official" : !isConference(p) && p.status === "editorial" ? undefined : p.status}
        trail={crumbs}
        mockup={v || isDeals ? undefined : variantFor(p) ? <HeroArt variant={variantFor(p)!} /> : <HeroMockup p={p} minutes={readMinutes(p)} kids={pagesInCategory(p.category).filter((x) => x.path !== p.path).map((x) => ({ title: x.title, path: x.path }))} />}
        badges={p.kind === "article" ? [`${readMinutes(p)} min read`] : []}
        primary={isDeals ? { label: "View Plans", href: "/product/pricing#pricing" } : p.path === "/contact" ? { label: "Send A Message", href: "#contact-form" } : p.path === "/stay-informed" ? { label: "Subscribe", href: "#subscribe" } : isConference(p) ? { label: "Stay Informed", href: "/stay-informed" } : { label: "Contact Lead27", href: "/contact" }}
        secondary={isDeals ? undefined : categories[p.category].hub !== p.path && p.category !== "main" ? { label: `All ${categories[p.category].label}`, href: categories[p.category].hub } : isConference(p) ? { label: "Contact LEAD27", href: "/contact" } : { label: "See Pricing", href: "/product/pricing" }}
      />
      <section className={`relative py-10 sm:py-14 md:py-20${isDeals ? "" : " pm"}`}>
        {!isDeals && <PageMotion />}
        <Container>
          {p.path === "/contact" && <ContactSection><ContactForm /></ContactSection>}
          {p.path === "/stay-informed" && <div id="subscribe" className="glass mb-10 max-w-xl scroll-mt-28 rounded-2xl p-5 sm:p-8"><NewsletterForm /></div>}
          {p.path === "/frequently-asked-questions" && (
            <div className="mx-auto mb-10 w-full max-w-3xl sm:mb-14">
              <SectionHeader badge="Page FAQs" title="Frequently Asked Questions" subtitle="Answers based only on confirmed LEAD27 information." />
              <div className="mt-8 sm:mt-12"><FaqList items={faqs} /></div>
            </div>
          )}
          {isDeals && <Suspense fallback={null}><DealsHub /></Suspense>}
          {p.path === "/site-map" && <SiteMapListing />}
          {p.path === "/platform-ecosystem" && (() => { const kids = pagesInCategory("platform").filter((x) => x.path !== p.path); return <EcosystemMap total={kids.length} nodes={kids.slice(0, 10).map((x) => ({ title: toTitleCase(x.title), href: publicPath(x.path) }))} />; })()}
          {p.path === "/about" && <AboutLead27 />}
          {!isDeals && p.sections.length > 0 && (LEGAL_SLUGS[p.path] ? <MdLegal slug={LEGAL_SLUGS[p.path]}>{p.kind === "legal" ? <LegalBody p={p} /> : <Presented p={p} />}</MdLegal> : p.kind === "legal" ? <LegalBody p={p} /> : <Presented p={p} />)}
          {p.path === "/about" && (
            <div className="mt-10 sm:mt-14">
              <div className="mb-8 sm:mb-10"><SectionHeader badge="About" title="Get To Know LEAD27" subtitle="Our story, mission, values, leadership, team and locations." /></div>
              <HubListing p={p} category="company" only="/about/" />
            </div>
          )}
          {(() => {
            const sec = p.path === "/site-map" || isDeals ? undefined : sectionOf(p);
            return sec ? (
              <div className={p.sections.length ? "mt-10 sm:mt-14" : ""}>
                {p.sections.length > 0 && <div aria-hidden className="section-divider mb-10 sm:mb-14" />}
                <div className="mb-8 sm:mb-10"><SectionHeader badge={categories[sec].label} title={`Explore ${categories[sec].label}`} subtitle="Every page in this section, in one place." /></div>
                <HubListing p={p} category={sec} />
              </div>
            ) : null;
          })()}
        </Container>
      </section>
      {!isDeals && <RelatedLinks paths={p.related} />}
      {isDeals ? null : isConference(p) ? <CTA /> : <CTA eyebrow="Lead27" title="Questions About Lead27?" text="Talk to the Lead27 team about plans, a demo or anything on this page." href="/contact" label="Contact Lead27" secondaryHref="/product/pricing" secondaryLabel="See Pricing" />}
      {p.path !== "/frequently-asked-questions" && <PageFaq path={p.path} />}
    </>
  );
}
