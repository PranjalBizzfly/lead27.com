import Link from "next/link";
import { SectionHeader, btnPrimary, btnGhost } from "@/components/ui";
import { PLANS } from "@/content/plans";
import { publicPath } from "@/content/urls";

/* Everything here restates wording that already appears on the Lead27 home, product and pricing pages. Nothing new is claimed. */
const SOURCES = ["Google Maps", "LinkedIn", "IndiaMART"];

const WHAT = [
  { k: "Discovery", t: "Find Your Ideal Customers", d: "Turn an industry and location into a focused prospect list.", p: ["Google Maps, LinkedIn & IndiaMART", "Background workers handle the search"] },
  { k: "Enrichment", t: "Know More Before You Reach Out", d: "Bring contact details and business context into one view.", p: ["Email syntax, domain & phone format checks", "Websites, reviews & social profiles"] },
  { k: "Outreach", t: "Start The Next Conversation", d: "Prepare personalised emails and follow-ups in a shared workspace.", p: ["Personalised drafts & email threads", "My Leads organisation & CSV export"] },
];

const STEPS = [
  { t: "Define Your Search", d: "Choose an industry, a location and a source." },
  { t: "Build The Bigger Picture", d: "Leads are enriched with contact details, website and company context." },
  { t: "Take The Next Step", d: "Work from organised, export-ready lead lists." },
];

const CAPS = [
  { t: "Data sources", d: "Lead27 discovers and enriches business leads from Google Maps, LinkedIn and IndiaMART, providing available contact details, company information and business insights." },
  { t: "AI lead scoring", d: "Every lead is ranked by data quality, business potential, website health and buying intent, so your team focuses on the prospects most likely to convert." },
  { t: "SEO reports", d: "Lead27 audits each business website and generates an actionable SEO report, surfacing issues and digital growth opportunities you can pitch." },
  { t: "Lead management", d: "Organise prospects in My Leads and export them to CSV, with role-based access across your team." },
];

const LINKS = [
  { l: "Features", h: "/product/features" }, { l: "Workflow", h: "/product/workflow" }, { l: "Pricing", h: "/product/pricing" },
  { l: "FAQ", h: "/product/faq" }, { l: "Contact", h: "/product/contact" },
];

const price = (m: number, c: string) => (m === 0 ? "Free" : `${c === "INR" ? "₹" : c + " "}${m.toLocaleString("en-IN")}/mo`);

export function AboutLead27() {
  return (
    <div className="mb-10 space-y-10 sm:mb-14 sm:space-y-14">
      <section aria-labelledby="al-what">
        <SectionHeader badge="About Lead27" title="What Lead27 Is" subtitle="A lead generation workspace that finds, enriches and organises business leads, so your team can reach out with context." />
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Lead sources">
          {SOURCES.map((s) => <li key={s} className="rounded-full border border-line bg-surface-2/60 px-4 py-1.5 text-sm font-semibold text-ink">{s}</li>)}
        </ul>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {WHAT.map((w, i) => (
            <li key={w.k} className="glass rounded-2xl p-6">
              <span className="text-xs font-bold tracking-widest text-accent">{String(i + 1).padStart(2, "0")} · {w.k.toUpperCase()}</span>
              <h3 id={i === 0 ? "al-what" : undefined} className="mt-3 font-display text-xl text-ink">{w.t}</h3>
              <p className="mt-2 text-muted">{w.d}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink">{w.p.map((x) => <li key={x}>✓ {x}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="How Lead27 works">
        <SectionHeader badge="How It Works" title="Three Steps From Search To Outreach" />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.t} className="glass rounded-2xl p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-display text-lg text-ink">{s.t}</h3>
              <p className="mt-2 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="What you get">
        <SectionHeader badge="Capabilities" title="What You Get" />
        <dl className="mt-10 grid gap-5 sm:grid-cols-2">
          {CAPS.map((c) => (
            <div key={c.t} className="glass rounded-2xl p-6">
              <dt className="font-display text-lg text-ink">{c.t}</dt>
              <dd className="mt-2 text-muted">{c.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Plans">
        <SectionHeader badge="Plans" title="Free, Pro And Business" subtitle="Simple pricing. Full details, annual prices and current offers are on the Pricing page." />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <li key={p.id} className="glass rounded-2xl p-6">
              <div className="flex items-baseline justify-between gap-3"><h3 className="font-display text-xl text-ink">{p.name}</h3><b className="text-accent">{price(p.monthlyPrice, p.currency)}</b></div>
              <p className="mt-2 text-muted">{p.desc}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href={publicPath("/product/pricing#pricing")} className={btnPrimary}>View Plans</Link>
        {LINKS.filter((l) => l.l !== "Pricing").map((l) => <Link key={l.h} href={publicPath(l.h)} className={btnGhost}>{l.l}</Link>)}
      </div>
    </div>
  );
}
