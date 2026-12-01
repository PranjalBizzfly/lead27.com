"use client";

/* Fair Price Guarantee (/pricing/fair-price-guarantee): country-based pricing policy and the
   searchable discount-per-country table. All rates come from src/content/fair-price.ts. */

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import type { SiteMenu } from "@/content/menu";
import { COUNTRIES, DISCOUNTS_APPROVED, GDP_SOURCE, TIERS, tierById, type CountryRow, type TierId } from "@/content/fair-price";
import { EASE, LandingShell, type Go } from "./Landing";
import { FxLayer } from "@/components/fx/FxLayer";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <motion.div className="pp-heading" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <span className="ls-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </motion.div>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

/* ---------- content ---------- */
const HOW = [
  { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20", title: "Based On Your Primary Country", body: "Pricing follows the country where your business is registered and primarily operates, not where an individual user happens to log in from." },
  { icon: "M3 3v18h18M7 15l4-4 3 3 5-6", title: "Linked To GDP Per Capita", body: "Each country is placed in a pricing tier using its GDP per capita from the World Bank. Lower-income economies fall into tiers with a larger reduction." },
  { icon: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z", title: "Verified Before It Applies", body: "A country discount is applied after a short verification of your business details. Once approved, it is applied to your subscription at checkout." },
];

const RULES: { icon: string; title: string; body: string }[] = [
  { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20", title: "Eligible Countries", body: "Every country in the table below can apply. Countries without current GDP data are reviewed individually rather than excluded." },
  { icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4", title: "Business Size", body: "The programme is intended for small and mid-sized businesses, startups, non-profits and educational organisations. Large enterprises and subsidiaries of multinational groups pay standard pricing." },
  { icon: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z", title: "Primary Country Verification", body: "We confirm your primary country from business registration, tax or billing records. VPNs, virtual offices or a single team member abroad do not change your tier." },
  { icon: "M2 7h20v12H2zM2 11h20M6 15h4", title: "Billing And Payment", body: "The billing address and payment method must match the verified country. Prices are charged in the plan currency shown at checkout." },
  { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Monthly And Annual Billing", body: "Approved discounts apply to paid plans billed monthly, and to annual billing where it is offered. The Free plan is already free and is not discounted." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Validity And Policy Changes", body: "Discounts are reviewed periodically as economic data is updated. If your tier changes, the new rate applies from your next renewal, never mid-term." },
  { icon: "M9 9l6 6M15 9h.01M9 15h.01M20 12l-8 8-9-9V3h8z", title: "Combining Offers", body: "Country discounts cannot be combined with other promotions, coupons or seasonal campaigns. Where several apply, the single largest reduction is used." },
  { icon: "M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z", title: "Fair Use", body: "Lead27 may withdraw a discount obtained with inaccurate information. We will tell you first and give you the chance to correct the details." },
];

const STEPS = [
  { title: "Select A Pricing Plan", body: "Choose the Growth or Scale plan that fits your team." },
  { title: "Select Your Primary Country", body: "Find your country in the table below to see its tier." },
  { title: "Submit Business Details", body: "Share your registered business name, country and website." },
  { title: "Request Discount Verification", body: "Contact the Lead27 team with your details to start a review." },
  { title: "Receive Eligibility Confirmation", body: "We confirm your tier, usually within a few business days." },
  { title: "Apply The Approved Discount", body: "The approved rate is applied to your subscription at checkout." },
];

/* ---------- discount table ---------- */
type SortKey = "name" | "code" | "gdp" | "discount";

const discountOf = (c: CountryRow) => tierById(c.tier).discount;

/** Plain discount text, as in the reference table: "40%", "0%", or TBC until rates are approved. */
function discountText(c: CountryRow): string {
  const d = discountOf(c);
  if (d == null) return "Reviewed individually";
  if (d === 0) return "0%";
  return DISCOUNTS_APPROVED ? `${d}%` : "TBC";
}

type SortState = { key: SortKey; dir: 1 | -1 };
function Th({ k, sort, onSort, children, className }: { k: SortKey; sort: SortState; onSort: (k: SortKey) => void; children: ReactNode; className?: string }) {
  const active = sort.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={className}>
      <button type="button" className="fp-sort" onClick={() => onSort(k)} data-active={active}>
        {children}
        <span aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
      </button>
    </th>
  );
}

function DiscountTable() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [tier, setTier] = useState<"all" | TierId>("all");
  // Default order matches the reference: lowest GDP per capita first.
  const [sort, setSort] = useState<SortState>({ key: "gdp", dir: 1 });
  const query = useDeferredValue(q.trim().toLowerCase());

  const regions = useMemo(() => [...new Set(COUNTRIES.map((c) => c.region))].sort(), []);
  const rows = useMemo(() => {
    const list = COUNTRIES.filter(
      (c) =>
        (region === "all" || c.region === region) &&
        (tier === "all" || c.tier === tier) &&
        (!query || c.name.toLowerCase().includes(query) || c.code3.toLowerCase() === query || c.code.toLowerCase() === query),
    );
    const val = (c: CountryRow): string | number | null =>
      sort.key === "name" ? c.name : sort.key === "code" ? c.code3 : sort.key === "gdp" ? c.gdpPerCapita : discountOf(c);
    return [...list].sort((a, b) => {
      const x = val(a), y = val(b);
      // Rows without data always sit at the bottom, whichever direction is chosen.
      if (x == null || y == null) return x == null && y == null ? a.name.localeCompare(b.name) : x == null ? 1 : -1;
      const r = typeof x === "string" ? x.localeCompare(y as string) : x - (y as number);
      return (r || a.name.localeCompare(b.name)) * sort.dir;
    });
  }, [query, region, tier, sort]);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : key === "discount" ? -1 : 1 }));
  const th = { sort, onSort: sortBy };
  const reset = () => { setQ(""); setRegion("all"); setTier("all"); };
  const filtered = q || region !== "all" || tier !== "all";

  return (
    <motion.div className="fp-table-card lpx-card" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <div className="fp-controls">
        <label className="fp-search">
          <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code…" aria-label="Search countries" />
        </label>
        <label className="fp-select">
          <span>Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="fp-select">
          <span>Discount</span>
          <select value={tier} onChange={(e) => setTier(e.target.value as "all" | TierId)}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => (
              <option key={t.id} value={t.id}>{t.label}{DISCOUNTS_APPROVED && t.discount != null ? ` (${t.discount === 0 ? "standard" : `${t.discount}% off`})` : ""}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="fp-meta" aria-live="polite">
        <span><b>{rows.length}</b> of {COUNTRIES.length} countries</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>

      <div className="fp-scroll">
        <table className="fp-table">
          <caption className="sr-only">Discount per country. Select a column header to sort.</caption>
          <thead>
            <tr>
              <Th {...th} k="name">Primary Country</Th>
              <Th {...th} k="code">Country Code</Th>
              <Th {...th} k="gdp">GDP Per Capita</Th>
              <Th {...th} k="discount">% Discount</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code}>
                <th scope="row" data-label="Primary country">{c.name}</th>
                <td data-label="Country code">{c.code3}</td>
                <td data-label="GDP per capita">{c.gdpPerCapita != null ? usd.format(c.gdpPerCapita) : "Not reported"}</td>
                <td data-label="% Discount">{discountText(c)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="fp-empty">No countries match your search. <button type="button" onClick={reset}>Clear filters</button></p>
        )}
      </div>

      <p className="fp-source">
        GDP per capita in current US$, most recent year reported, from the{" "}
        <a href={GDP_SOURCE.url} target="_blank" rel="noopener noreferrer">World Bank</a> (retrieved {GDP_SOURCE.fetchedAt}).
        Country names follow World Bank conventions and do not imply any position on territorial status.
      </p>
    </motion.div>
  );
}

/* ---------- page ---------- */
function Content({ onEnter, contact }: { onEnter: Go; contact: () => void }) {
  const toTable = () => document.getElementById("discounts")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const counts = TIERS.map((t) => ({ t, n: COUNTRIES.filter((c) => c.tier === t.id).length }));
  return (
    <>
      <section className="pp-hero fp-hero">
        <FxLayer />
        <div className="pp-grid-bg" aria-hidden="true" />
        <div className="hero-plane pp-plane" aria-hidden="true" />
        <div className="par-slow pp-par" aria-hidden="true"><div className="pp-orb pp-orb-a" /></div>
        <div className="par-fast pp-par" aria-hidden="true"><div className="pp-orb pp-orb-b" /></div>
        <div className="lpx-container relative z-10 fp-hero-grid">
        <div>
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/product/pricing">Pricing</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Fair Price Guarantee</span>
          </nav>
          <motion.span className="lpx-eyebrow" {...reveal} transition={{ duration: 0.45, ease: EASE }}>Pricing Policy</motion.span>
          <motion.h1 className="pp-title" {...reveal} transition={{ delay: 0.06, duration: 0.55, ease: EASE }}>
            Fair Price <span className="lpx-grad-text">Guarantee.</span>
          </motion.h1>
          <motion.p className="pp-lead" {...reveal} transition={{ delay: 0.12, duration: 0.5, ease: EASE }}>
            Great lead generation should not depend on where your business is based. Lead27 adjusts paid plan pricing by country, using GDP per capita, so teams in every economy pay a price that is fair for them.
          </motion.p>
          <motion.div className="pp-hero-actions" {...reveal} transition={{ delay: 0.18, duration: 0.5, ease: EASE }}>
            <button type="button" className="lpx-btn lpx-btn-primary" onClick={toTable}><span className="relative z-10">Find Your Country</span></button>
            <Link className="lpx-btn lpx-btn-ghost" href="/product/pricing">View Plans</Link>
          </motion.div>
          <motion.div className="fp-hero-stats" {...reveal} transition={{ delay: 0.24, duration: 0.5, ease: EASE }}>
            <div><b>{COUNTRIES.length}</b><span>Countries Covered</span></div>
            <div><b>{TIERS.length - 1}</b><span>Pricing Tiers</span></div>
            <div><b>0</b><span>Hidden Fees</span></div>
          </motion.div>
        </div>

        <motion.aside className="fp-snapshot" aria-label="Countries per pricing tier" initial={{ opacity: 0, y: 30, rotateX: 10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: EASE }}>
          <div className="fp-snapshot-head">
            <span className="fp-snapshot-dot" aria-hidden="true" />
            <b>Pricing Tiers</b>
            <small>by GDP per capita</small>
          </div>
          <ul>
            {counts.map(({ t, n }, i) => (
              <li key={t.id} data-tier={t.id}>
                <div className="fp-snapshot-row">
                  <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                  <span className="fp-snapshot-val">{t.id === "review" ? "Case by case" : t.discount === 0 ? "List price" : DISCOUNTS_APPROVED ? `${t.discount}% off` : "Rate TBC"}</span>
                </div>
                <div className="fp-bar" aria-hidden="true">
                  <motion.i initial={{ width: 0 }} animate={{ width: `${(n / COUNTRIES.length) * 100}%` }} transition={{ delay: 0.5 + i * 0.1, duration: 0.9, ease: EASE }} />
                </div>
                <small>{n} countries</small>
              </li>
            ))}
          </ul>
          <p className="fp-snapshot-foot">Source: World Bank, {GDP_SOURCE.fetchedAt.slice(0, 4)}</p>
        </motion.aside>
        </div>
      </section>

      {!DISCOUNTS_APPROVED && (
        <div className="lpx-container">
          <div className="fp-notice" role="note">
            <Icon d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            <p><b>Discount rates are being finalised.</b> Country tiers are shown below, but the percentage for each tier is still to be confirmed by Lead27. Contact our team to check eligibility today.</p>
          </div>
        </div>
      )}

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="HOW IT WORKS" title="How Country-Based Pricing Works." lead="Discounts vary by country. Your tier is set by the economy your business operates in, and confirmed before it is applied." />
          <div className="pp-cards" data-cols={3}>
            {HOW.map((c, i) => (
              <motion.div key={c.title} className="pp-card lpx-card" {...reveal} transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}>
                <span className="pp-card-icon"><Icon d={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </div>
          <motion.div className="fp-tiers" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
            {counts.map(({ t, n }) => (
              <div key={t.id} className="fp-tier" data-tier={t.id}>
                <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                <b>{t.id === "review" ? "Case by case" : DISCOUNTS_APPROVED ? (t.discount === 0 ? "List price" : `${t.discount}% off`) : t.discount === 0 ? "List price" : "Rate TBC"}</b>
                <small>
                  {t.minGdp == null ? "No current GDP data" : t.maxGdp == null ? `GDP ≥ ${usd.format(t.minGdp)}` : `${usd.format(t.minGdp)} – ${usd.format(t.maxGdp)}`}
                </small>
                <small>{n} countries</small>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="ELIGIBILITY" title="Eligibility And Rules." lead="Simple rules that keep pricing fair for every customer." />
          <div className="fp-rules">
            {RULES.map((r, i) => (
              <motion.div key={r.title} className="fp-rule lpx-card" {...reveal} transition={{ delay: (i % 4) * 0.05, duration: 0.45, ease: EASE }}>
                <span className="fp-rule-check" aria-hidden="true"><Icon d={r.icon} /></span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="HOW TO APPLY" title="Apply In Six Simple Steps." />
          <ol className="fp-steps">
            {STEPS.map((s, i) => (
              <motion.li key={s.title} className="fp-step lpx-card" {...reveal} transition={{ delay: (i % 3) * 0.06, duration: 0.45, ease: EASE }}>
                <span className="pp-step-n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="fp-apply">
            <button type="button" className="lpx-btn lpx-btn-primary" onClick={contact}><span className="relative z-10">Request Discount Verification</span></button>
          </div>
        </div>
      </section>

      <section className="lpx-section" id="discounts">
        <div className="lpx-container">
          <Heading
            eyebrow="DISCOUNT PER COUNTRY"
            title="Find Your Country's Price."
            lead={<>Search, filter and sort all {COUNTRIES.length} countries. Listed from the lowest GDP per capita to the highest.</>}
          />
          <DiscountTable />
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <motion.div className="pp-cta" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
            <div>
              <h2>Questions About Your Country&apos;s Price?</h2>
              <p>Tell us where your business is based and we will confirm your tier.</p>
            </div>
            <div className="pp-cta-actions">
              <button type="button" className="lpx-btn lpx-btn-primary" onClick={() => onEnter("apply")}><span className="relative z-10">Get Started For Free</span></button>
              <button type="button" className="lpx-btn lpx-btn-ghost" onClick={contact}>Talk To Our Team</button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export function FairPricePage({ menu }: { menu: SiteMenu }) {
  return (
    <MotionConfig reducedMotion="user">
      <LandingShell menu={menu} page="pricing">
        {({ onEnter, contact }) => <Content onEnter={onEnter} contact={contact} />}
      </LandingShell>
    </MotionConfig>
  );
}
