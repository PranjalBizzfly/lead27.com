"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { OFFER_CATEGORIES, daysBetween, featuredOffer, offerStatus, publicOffers, useLiveOffers, useToday, type Offer, type OfferStatus } from "@/content/offers";
import { ALL_CAMPAIGNS, CAMPAIGN_DEFS, upcomingCampaigns } from "@/content/campaigns";
import { dealPath } from "@/content/offer-slugs";
import { themeOf } from "@/content/offer-themes";
import { openOffer } from "@/lib/offer";
import { publicPath } from "@/content/urls";
import "./pricing-offers.css";

/* The Offers section of the pricing page (id="pricing-offers"). Everything comes from src/content (campaign calendar +
   offers): the banner shows the offer running today and changes by itself when it ends and the next one starts; the
   calendar shows what is coming; the category panels list verified offers by status. Nothing here is hard-coded. */

const ICONS: Record<string, string> = {
  seasonal: "M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  festival: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 3v4M17 5h4M5 17v4M3 19h4",
  yearly: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 18h2",
  special: "M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z",
  limited: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 1h6",
};
const Ico = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const short = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const LABEL: Record<OfferStatus, string> = { active: "Active", upcoming: "Upcoming", expired: "Expired" };
/** The offer's own page, for any campaign offer (ids are "<campaign>-<year>"); none for one-off offers outside the calendar. */
const offerPageHref = (id: string) => { const def = CAMPAIGN_DEFS.find((d) => d.id === id.replace(/-\d{4}$/, "")); return def ? publicPath(dealPath(def)) : undefined; };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

function Banner({ today }: { today: string }) {
  const live = featuredOffer(today);
  // Nothing running: tease the next published offer if it starts soon.
  const next = live ? undefined : publicOffers().filter((o) => offerStatus(o, today) === "upcoming" && daysBetween(today, o.startDate) <= 45).sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  const o = live ?? next;
  if (!o) return null;
  const th = themeOf(o.theme);
  const left = live ? daysBetween(today, o.endDate) + 1 : daysBetween(today, o.startDate);
  const style = { "--bg": th.gradient, "--ac": th.accent, "--lights": th.lights ?? "none", "--lsize": th.lightsSize ?? "auto" } as CSSProperties;
  return (
    <aside key={o.id} className="of-banner" style={style} aria-label={live ? "Offer running now" : "Next offer"}>
      {th.stripe && <i className="of-banner-stripe" style={{ background: th.stripe }} aria-hidden="true" />}
      <div className="of-banner-main">
        <span className="of-banner-chip"><i aria-hidden="true" />{live ? "Live now" : "Coming up"}{o.occasion ? ` · ${o.occasion}` : ""}</span>
        <h4>{o.name}</h4>
        {o.benefit && <p className="of-banner-benefit">{o.benefit}</p>}
        <p className="of-banner-desc">{o.description}</p>
        <p className="of-banner-meta">{o.plan ?? "All plans"} · {short(o.startDate)} to {fmt(o.endDate)}</p>
        <div className="of-banner-actions">
          <a className="of-btn of-banner-btn" href="#pricing">{live ? "Claim this offer" : "See the plans"}</a>
          {o.terms && <details className="of-banner-terms"><summary>Terms</summary><p>{o.terms}</p></details>}
        </div>
      </div>
      <div className="of-banner-count" role="timer" aria-label={live ? `Ends in ${plural(left, "day")}` : `Starts in ${plural(left, "day")}`}>
        <small>{live ? (left === 1 ? "Last day" : "Ends in") : "Starts in"}</small>
        <b>{live && left === 1 ? "Today" : left}</b>
        <span>{live && left === 1 ? "ends tonight" : left === 1 ? "day" : "days"}</span>
      </div>
    </aside>
  );
}

function Card({ o, status, i }: { o: Offer; status: OfferStatus; i: number }) {
  const href = offerPageHref(o.id);
  return (
    <article className="of-card" data-status={status} style={{ "--i": i } as CSSProperties}>
      <span className="of-badge" data-status={status}><i aria-hidden="true" />{LABEL[status]}</span>
      <h4>{o.name}</h4>
      {o.benefit && <p className="of-card-benefit">{o.benefit}</p>}
      <p>{o.description}</p>
      <dl>
        <div><dt>Plan</dt><dd>{o.plan ?? "All plans"}</dd></div>
        <div><dt>Valid</dt><dd>{fmt(o.startDate)} to {fmt(o.endDate)}</dd></div>
      </dl>
      {o.terms && <p className="of-terms"><b>Terms:</b> {o.terms}</p>}
      {href && <Link className="of-btn of-view of-stretch" href={href} aria-label={`View offer: ${o.name}`}>View Offer <span aria-hidden="true">→</span></Link>}
    </article>
  );
}

export function PricingOffers() {
  useLiveOffers();
  const today = useToday();
  const all = publicOffers().map((o) => ({ o, s: offerStatus(o, today) }));
  const order: OfferStatus[] = ["active", "upcoming", "expired"];
  // Expired offers are only kept for the current year, so the panels do not grow forever.
  const year = today.slice(0, 4);
  const shown = all.filter((x) => x.s !== "expired" || x.o.endDate.startsWith(year));
  const coming = upcomingCampaigns(today, 4);
  // Summary counts this year's calendar (every campaign with confirmed dates, even while its details are still coming) plus any other confirmed offers.
  const cal = ALL_CAMPAIGNS.filter((c) => c.datesVerified && (c.startDate.startsWith(year) || c.endDate.startsWith(year)));
  const calIds = new Set(cal.map((c) => c.id));
  const count = (st: OfferStatus) => cal.filter((c) => (c.endDate < today ? "expired" : c.startDate > today ? "upcoming" : "active") === st).length + shown.filter((x) => x.s === st && !calIds.has(x.o.id)).length;
  const first = coming[0];
  const when = (d: number, live: boolean) => (live ? "is on now" : d === 0 ? "starts today" : d === 1 ? "starts tomorrow" : `starts in ${d} days`);

  return (
    <div id="pricing-offers" tabIndex={-1} className="of-wrap" aria-labelledby="of-h">
      <div className="of-orb of-orb-a" aria-hidden="true" /><div className="of-orb of-orb-b" aria-hidden="true" />
      <header className="of-head">
        <span className="of-eyebrow">Offers</span>
        <h3 id="of-h">Lead27 <span className="of-grad">Offers</span></h3>
        <p>Offers follow the calendar: each one starts and ends on its own dates, and this page changes with it. Nothing is listed until the Lead27 team has confirmed it.</p>
        <Link className="of-btn of-view-all" href={publicPath("/live-deals")}>View All Offers <span aria-hidden="true">→</span></Link>
        <ul className="of-stats" aria-label="Offer summary">
          {order.map((s) => <li key={s} data-status={s}><b>{count(s)}</b><span>{LABEL[s]}</span></li>)}
        </ul>
      </header>

      <Banner today={today} />

      <div className="of-cal" role="region" aria-labelledby="of-cal-h">
        <h4 id="of-cal-h">Offer calendar</h4>
        {first && (
          <p className="of-cal-lead"><b>{first.occasion}</b> {when(first.daysToStart, first.live)}.{" "}
            {first.published ? `The offer is "${first.title}".` : "Offer details are coming soon."}</p>
        )}
        <ol className="of-cal-list">
          {coming.map((c, i) => {
            const [, m, d] = c.startDate.split("-").map(Number);
            const th = themeOf(c.theme);
            return (
              <li key={c.id} className="of-cal-item" data-next={i === 0} data-cat={c.category} style={{ "--i": i, "--of-a": th.accent } as CSSProperties}>
                <span className="of-cal-date" style={{ background: th.gradient }}><small>{MONTHS[m - 1]}</small><b>{d}</b></span>
                <div>
                  <h5><Link className="of-cal-link" href={offerPageHref(c.id) ?? publicPath("/live-deals")}>{c.name}</Link></h5>
                  <span className="of-cal-when">{c.live ? "On now" : c.daysToStart === 0 ? "Starts today" : `Starts in ${plural(c.daysToStart, "day")}`}</span>
                  <p>{short(c.startDate)} to {short(c.endDate)} · {c.published ? c.title : "Offer details coming soon"}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="of-cats">
        {OFFER_CATEGORIES.map((c) => {
          const mine = shown.filter((x) => x.o.category === c.id);
          return (
            <section key={c.id} id={`offers-${c.id}`} className="of-sec" data-cat={c.id} aria-labelledby={`${c.id}-h`}>
              <div className="of-deco" aria-hidden="true" />
              <header className="of-sec-head">
                <span className="of-ico"><Ico d={ICONS[c.id]} /></span>
                <div><h4 id={`${c.id}-h`}>{c.name}</h4><p>{c.blurb}</p></div>
              </header>
              {mine.length === 0 ? (
                <div className="of-empty">
                  <span className="of-empty-ico" aria-hidden="true"><Ico d={ICONS[c.id]} size={24} /></span>
                  <p><b>No {c.singular} offers right now.</b> New offers coming soon: each will appear here with its plan, dates and terms.</p>
                </div>
              ) : (
                order.map((s) => {
                  const list = mine.filter((x) => x.s === s);
                  return list.length ? (
                    <div key={s} className="of-group">
                      <h5 className="of-group-h">{LABEL[s]}</h5>
                      <div className="of-grid">{list.map((x, i) => <Card key={x.o.id} o={x.o} status={s} i={i} />)}</div>
                    </div>
                  ) : null;
                })
              )}
            </section>
          );
        })}
      </div>
      <div className="of-foot">
        <Link className="of-btn" href={publicPath("/live-deals")}>View All Offers <span aria-hidden="true">→</span></Link>
        <button type="button" className="of-btn of-btn-ghost" onClick={openOffer}>Show The Welcome Popup</button>
        <Link className="of-btn of-btn-ghost" href="/product/contact">Ask The Team</Link>
      </div>
    </div>
  );
}
