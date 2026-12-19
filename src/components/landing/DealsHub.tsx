"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ALL_CAMPAIGNS, CAMPAIGN_DEFS } from "@/content/campaigns";
import { dealPath } from "@/content/offer-slugs";
import { OFFER_CATEGORIES, daysBetween, offerStatus, publicOffers, useLiveOffers, useToday, type Offer, type OfferCategoryId } from "@/content/offers";
import { themeOf, type OfferThemeId } from "@/content/offer-themes";

import { usePub } from "@/lib/public-path";
import { Countdown } from "./lead27/PromoPopup";
import { openBookDemo } from "@/lib/demo";
import "./lead27/offer-popup.css";
import "./deals-hub.css";

/* The Live Deals page: current offers first, then everything upcoming, browsable by category.
   One source of truth: the same campaign calendar and offer list that feed the Pricing page, the banner and the popup.
   Status comes from the dates and from approval: a campaign with no approved offer is a DRAFT and is never shown as available.
   A percentage is shown only when the team has approved that exact figure (discountPercent); otherwise the approved benefit
   text is shown, and a draft shows no benefit at all. */

type Status = "active" | "upcoming" | "draft" | "expired";
interface Deal {
  id: string;
  /** Campaign definition: decides the address of the offer's own page. Absent for one-off offers outside the calendar. */
  defId?: string;
  name: string;
  occasion: string;
  category: OfferCategoryId;
  theme: OfferThemeId;
  start: string;
  end: string;
  status: Status;
  /** True when no approved offer exists for this campaign yet. */
  draft: boolean;
  offer?: Offer;
}

const ICONS: Record<OfferCategoryId, string> = {
  seasonal: "M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  festival: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 3v4M17 5h4M5 17v4M3 19h4",
  yearly: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 18h2",
  special: "M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z",
  limited: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 1h6",
};
const Ico = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const PRICING_HREF = "/product/pricing#pricing";
const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const short = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const STATUS_LABEL: Record<Status, string> = { active: "Active", upcoming: "Upcoming", draft: "Draft", expired: "Expired" };

function buildDeals(today: string): Deal[] {
  const year = today.slice(0, 4);
  const out: Deal[] = [];
  const have = new Set<string>();
  const offers = new Map(publicOffers().map((o) => [o.id, o]));
  for (const c of ALL_CAMPAIGNS) {
    if (!c.datesVerified) continue;
    const soon = c.startDate > today && daysBetween(today, c.startDate) <= 120;
    if (!(c.startDate.startsWith(year) || c.endDate.startsWith(year) || soon)) continue;
    const offer = c.published ? offers.get(c.id) : undefined;
    const ended = c.endDate < today, started = c.startDate <= today;
    const status: Status = ended ? "expired" : offer && started ? "active" : !offer && started ? "draft" : "upcoming";
    out.push({ id: c.id, defId: c.defId, name: offer?.name ?? c.name, occasion: c.occasion, category: c.category, theme: c.theme, start: c.startDate, end: c.endDate, status, draft: !offer, offer });
    have.add(c.id);
  }
  // Confirmed one-off or feed offers that are not part of the calendar.
  for (const o of publicOffers()) {
    if (have.has(o.id)) continue;
    const st = offerStatus(o, today);
    out.push({ id: o.id, name: o.name, occasion: o.occasion ?? o.name, category: o.category, theme: o.theme ?? "brand", start: o.startDate, end: o.endDate, status: st, draft: false, offer: o });
  }
  return out.sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
}

function Discount({ offer, big }: { offer?: Offer; big?: boolean }) {
  if (offer?.discountPercent) {
    return <p className="dh-disc" data-big={big}><b>{offer.discountPercent}%</b><span>OFF</span></p>;
  }
  if (offer?.benefit) return <p className="dh-benefit" data-big={big}>{offer.benefit}</p>;
  return null;
}

function Card({ d, today, i, featured }: { d: Deal; today: string; i: number; featured?: boolean }) {
  const pub = usePub();
  const reduced = useReducedMotion();
  const th = themeOf(d.theme);
  const style = { "--dh-bg": th.gradient, "--dh-ac": th.accent, "--dh-lights": th.lights ?? "none", "--dh-lsize": th.lightsSize ?? "auto", "--i": i } as CSSProperties;
  const def = d.defId ? CAMPAIGN_DEFS.find((x) => x.id === d.defId) : undefined;
  const detailHref = def ? pub(dealPath(def)) : undefined;
  const left = daysBetween(today, d.end) + 1;
  const toStart = daysBetween(today, d.start);
  const [, m, day] = d.start.split("-").map(Number);
  const when = d.status === "active" ? (left === 1 ? "Last day" : `${plural(left, "day")} left`) : d.status === "upcoming" ? (toStart === 0 ? "Starts today" : `Starts in ${plural(toStart, "day")}`) : d.status === "draft" ? "Campaign window open" : "Ended";
  return (
    <motion.article
      className="dh-card"
      data-status={d.status}
      data-featured={featured}
      style={style}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${d.name}, ${STATUS_LABEL[d.status]}`}
    >
      <div className="dh-top">
        <i className="dh-lights" aria-hidden="true" />
        <div className="dh-top-row">
          <span className="dh-ico"><Ico d={ICONS[d.category]} size={featured ? 26 : 20} /></span>
          <span className="dh-badge" data-status={d.status}><i aria-hidden="true" />{STATUS_LABEL[d.status]}{d.draft && d.status !== "draft" && d.status !== "expired" ? " · Draft" : ""}</span>
        </div>
        <p className="dh-occasion">{d.occasion}</p>
        <h3>{d.name}</h3>
        {d.offer ? <Discount offer={d.offer} big={featured} /> : <p className="dh-date"><small>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]}</small><b>{day}</b></p>}
      </div>
      <div className="dh-body">
        {d.offer ? (
          <p className="dh-desc">{d.offer.description}</p>
        ) : (
          <p className="dh-desc dh-muted">{d.status === "expired" ? "This campaign has ended." : "Offer details have not been announced yet. Nothing is on offer until they are."}</p>
        )}
        <ul className="dh-meta">
          <li><span>Dates</span><b>{short(d.start)} to {fmt(d.end)}</b></li>
          <li><span>Status</span><b>{when}</b></li>
          {d.offer?.plan && <li><span>Plan</span><b>{d.offer.plan}</b></li>}
        </ul>
        {d.offer?.terms && <details className="dh-terms dh-above"><summary>Terms</summary><p>{d.offer.terms}</p></details>}
        <div className="dh-actions">
          {detailHref && <Link className="dh-btn dh-stretch" href={detailHref} aria-label={`View offer: ${d.name}`}>View Offer</Link>}
          {d.status !== "expired" && <Link className="dh-btn dh-btn-ghost dh-above" href={pub(PRICING_HREF)}>View Plans</Link>}
        </div>
      </div>
    </motion.article>
  );
}

/* The campaign that is on today but has no approved offer yet: a live, themed banner with a real countdown to the end of the
   campaign window. It states plainly that the offer details are still to come and invents no discount or benefit. */
function LiveBanner({ d, today }: { d: Deal; today: string }) {
  const pub = usePub();
  const reduced = useReducedMotion();
  const th = themeOf(d.theme);
  const def = d.defId ? CAMPAIGN_DEFS.find((x) => x.id === d.defId) : undefined;
  const left = daysBetween(today, d.end) + 1;
  const span = daysBetween(d.start, d.end) + 1;
  const pct = Math.min(100, Math.max(4, Math.round(((span - left + 1) / span) * 100)));
  const style = { "--dh-bg": th.gradient, "--dh-ac": th.accent, "--op-ac": th.accent, "--dh-lights": th.lights ?? "none", "--dh-lsize": th.lightsSize ?? "auto" } as CSSProperties;
  return (
    <motion.section className="dh-banner" style={style} aria-label={`${d.name} is on now`} initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      <i className="dh-lights" aria-hidden="true" />
      <span className="dh-orb dh-orb-a" aria-hidden="true" /><span className="dh-orb dh-orb-b" aria-hidden="true" />
      <span className="op-sparks" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--k": i } as CSSProperties} />)}</span>
      <div className="dh-banner-main">
        <p className="dh-banner-chip"><i aria-hidden="true" />Live now · {d.occasion}</p>
        <h3>{d.name}</h3>
        <p className="dh-banner-sub">Running {short(d.start)} to {fmt(d.end)}. The offer details have not been announced yet, so nothing is on offer until they are. This page updates by itself the moment they are.</p>
        <div className="dh-actions">
          {def && <Link className="dh-btn dh-btn-light" href={pub(dealPath(def))}>View Offer</Link>}
          <Link className={`dh-btn ${def ? "dh-btn-outline" : "dh-btn-light"}`} href={pub(PRICING_HREF)}>View Plans</Link>
          <button type="button" className="dh-btn dh-btn-outline" onClick={openBookDemo}>Book a Demo</button>
        </div>
      </div>
      <div className="dh-banner-time">
        <p className="dh-banner-label">{left === 1 ? "Last day. Ends tonight" : "Campaign ends in"}</p>
        <Countdown end={d.end} />
        <div className="op-progress" role="img" aria-label={`${pct}% of the campaign period has passed`}>
          <i style={{ width: pct + "%" }} />
          <span>{plural(left, "day")} left</span>
        </div>
      </div>
    </motion.section>
  );
}

type Filter = "all" | "upcoming" | OfferCategoryId;

export function DealsHub() {
  useLiveOffers();
  const today = useToday();
  const pub = usePub();
  const [filter, setFilter] = useState<Filter>("all");
  const [past, setPast] = useState(false);
  const deals = buildDeals(today);
  const active = deals.filter((d) => d.status === "active").sort((a, b) => a.end.localeCompare(b.end));
  const drafts = deals.filter((d) => d.status === "draft");
  const rest = deals.filter((d) => d.status !== "active");
  const browse = rest.filter((d) => (past ? true : d.status !== "expired")).filter((d) => (filter === "all" ? true : filter === "upcoming" ? d.status === "upcoming" : d.category === filter));
  const featured = active[0];
  const others = active.slice(1);
  const chips: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, { id: "upcoming", label: "Upcoming" }, ...OFFER_CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.name.replace(" Offers", "") }))];
  const pastCount = rest.filter((d) => d.status === "expired").length;

  return (
    <div className="dh">
      <section className="dh-sec" aria-labelledby="dh-now">
        <header className="dh-head">
          <h2 id="dh-now">Current Offers</h2>
          <span className="dh-count">{active.length ? `${active.length} running` : drafts.length ? "Campaign on now" : "None running"}</span>
        </header>
        {featured ? (
          <div className="dh-now-grid">
            <Card d={featured} today={today} i={0} featured />
            {others.length > 0 && <div className="dh-others">{others.map((d, i) => <Card key={d.id} d={d} today={today} i={i + 1} />)}</div>}
          </div>
        ) : drafts.length ? (
          <LiveBanner d={drafts[0]} today={today} />
        ) : (
          <div className="dh-empty">
            <span className="dh-empty-ico" aria-hidden="true"><Ico d={ICONS.special} size={26} /></span>
            <div>
              <h3>No confirmed offer is running right now</h3>
              <p>{drafts.length ? `${drafts.map((d) => d.name).join(" and ")} ${drafts.length === 1 ? "is" : "are"} on the calendar, but the offer itself has not been announced.` : "Check the upcoming campaigns below."} The Free plan is always available.</p>
              <div className="dh-actions"><Link className="dh-btn" href={pub(PRICING_HREF)}>View Plans</Link></div>
            </div>
          </div>
        )}
      </section>

      <section className="dh-sec" aria-labelledby="dh-more">
        <header className="dh-head">
          <h2 id="dh-more">Upcoming &amp; Other Offers</h2>
          <span className="dh-count">{browse.length} {browse.length === 1 ? "campaign" : "campaigns"}</span>
        </header>
        <div className="dh-chips" role="group" aria-label="Filter campaigns">
          {chips.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} data-on={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
          ))}
        </div>
        <ul className="dh-legend" aria-label="Status key">
          <li data-status="active"><i />Active: approved and running</li>
          <li data-status="upcoming"><i />Upcoming: starts later</li>
          <li data-status="draft"><i />Draft: no approved offer yet</li>
          <li data-status="expired"><i />Expired: ended</li>
        </ul>
        {browse.length ? (
          <div className="dh-grid" key={filter + String(past)}>
            {browse.map((d, i) => <Card key={d.id} d={d} today={today} i={i} />)}
          </div>
        ) : (
          <p className="dh-none">No {filter === "all" ? "" : filter === "upcoming" ? "upcoming " : (OFFER_CATEGORIES.find((c) => c.id === filter)?.singular ?? "") + " "}campaigns to show right now.</p>
        )}
        {pastCount > 0 && (
          <button type="button" className="dh-past" aria-pressed={past} onClick={() => setPast((v) => !v)}>{past ? "Hide past campaigns" : `Show past campaigns (${pastCount})`}</button>
        )}
      </section>
    </div>
  );
}
