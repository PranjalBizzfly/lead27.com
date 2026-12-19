"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { ALL_CAMPAIGNS, CAMPAIGN_DEFS, type Campaign } from "@/content/campaigns";
import { OFFER_CATEGORIES, daysBetween, publicOffers, useLiveOffers, useToday, type Offer } from "@/content/offers";
import { themeOf } from "@/content/offer-themes";
import { dealPath } from "@/content/offer-slugs";
import { countdownTarget, pickRun, splitDuration, windowStatus } from "@/lib/offer-window";
import { OFFERS_HREF } from "@/lib/offer";
import { openBookDemo } from "@/lib/demo";
import { usePub } from "@/lib/public-path";
import "./deals-hub.css";
import "./offer-detail.css";

/* One page per campaign: /live-deals/<slug>. Everything comes from the campaign calendar (campaigns.ts) and the approved
   offer list (offers.ts), the same sources as the Live Deals list, the pricing page offers, the banner and the popup, so a
   card and its page can never disagree. Status follows the dates in India time. Until the team has approved the offer
   for a campaign, the page says so plainly and shows no discount, benefit or terms. */

type Phase = "active" | "upcoming" | "draft" | "expired";
const LABEL: Record<Phase, string> = { active: "Live", upcoming: "Upcoming", draft: "Offer not announced", expired: "Expired" };
const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const short = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const PRICING_HREF = "/product/pricing#pricing";

const Ico = ({ d, size = 20 }: { d: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const I = {
  cal: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  tag: "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  file: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5",
  user: "M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  info: "M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  share: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14",
};

function useRun(defId: string, today: string) {
  const runs = ALL_CAMPAIGNS.filter((c) => c.defId === defId && c.datesVerified);
  return { runs, run: today ? pickRun(runs, today) : undefined };
}

/* Counts to the start (upcoming) or the last second (live) of the campaign, in India time. */
function Clock({ to, label }: { to: number; label: string }) {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setMs(Math.max(0, to - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [to]);
  const p = splitDuration(ms ?? 0);
  const cells: [string, number][] = [["Days", p.d], ["Hours", p.h], ["Minutes", p.m], ["Seconds", p.s]];
  return (
    <div className="od-clock" role="timer" aria-label={label} aria-live="off">
      {cells.map(([l, v]) => <div key={l}><b suppressHydrationWarning>{ms === null ? "--" : String(v).padStart(2, "0")}</b><small>{l}</small></div>)}
    </div>
  );
}

function Share({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  const go = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      setDone(true);
      window.setTimeout(() => setDone(false), 2200);
    } catch { /* cancelled or blocked: nothing to do */ }
  };
  return <button type="button" className="od-share" onClick={go}><Ico d={I.share} size={16} />{done ? "Link copied" : "Share this offer"}</button>;
}

function Related({ run, today }: { run: Campaign; today: string }) {
  const pub = usePub();
  const rows = CAMPAIGN_DEFS.filter((d) => d.id !== run.defId).map((d) => {
    const r = pickRun(ALL_CAMPAIGNS.filter((c) => c.defId === d.id && c.datesVerified), today);
    return r ? { d, r } : null;
  }).filter((x): x is { d: (typeof CAMPAIGN_DEFS)[number]; r: Campaign } => !!x && x.r.published && x.r.endDate >= today);
  // Same kind of offer first, then whatever starts soonest.
  rows.sort((a, b) => Number(b.d.category === run.category) - Number(a.d.category === run.category) || a.r.startDate.localeCompare(b.r.startDate));
  const pick = rows.slice(0, 3);
  if (!pick.length) return null;
  return (
    <section className="od-sec" aria-labelledby="od-rel">
      <h2 id="od-rel">Related offers</h2>
      <div className="od-rel">
        {pick.map(({ d, r }) => {
          const th = themeOf(d.theme);
          const st = windowStatus(r, today);
          return (
            <article key={d.id} className="od-rel-card" style={{ "--dh-bg": th.gradient, "--dh-ac": th.accent } as CSSProperties}>
              <div className="od-rel-top"><span className="od-chip" data-status={st}><i aria-hidden="true" />{LABEL[st === "active" ? "active" : "upcoming"]}</span><p>{d.occasion}</p></div>
              <h3>{d.name}</h3>
              <p className="od-rel-dates">{short(r.startDate)} to {fmt(r.endDate)}</p>
              <Link className="dh-btn od-stretch" href={pub(dealPath(d))}>View Offer</Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function OfferDetail({ defId }: { defId: string }) {
  useLiveOffers();
  const pub = usePub();
  const today = useToday();
  const def = CAMPAIGN_DEFS.find((d) => d.id === defId);
  const { runs, run } = useRun(defId, today);
  if (!def) return null;
  const th = themeOf(def.theme);
  const style = { "--dh-bg": th.gradient, "--dh-ac": th.accent, "--dh-lights": th.lights ?? "none", "--dh-lsize": th.lightsSize ?? "auto" } as CSSProperties;
  const crumbs = (
    <nav className="od-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href={pub("/")}>Home</Link></li>
        <li><Link href={pub("/live-deals")}>Offers &amp; Deals</Link></li>
        <li aria-current="page">{def.name}</li>
      </ol>
    </nav>
  );

  // No verified dates for any run (a festival whose dates are not confirmed): show the page, but no dates, status or countdown.
  if (!run) {
    return (
      <div className="od" style={style}>
        <section className="od-hero"><i className="dh-lights" aria-hidden="true" />
          <div className="od-wrap">{crumbs}
            <p className="od-occasion">{def.occasion}</p>
            <h1>{def.name}</h1>
            <p className="od-lead">The dates for this campaign have not been confirmed yet, so there is no start date, end date or offer to show. This page fills in on its own once they are.</p>
            <div className="od-actions"><Link className="dh-btn dh-btn-light" href={pub("/live-deals")}>See All Offers</Link><Link className="dh-btn dh-btn-outline" href={pub(PRICING_HREF)}>View Plans</Link></div>
          </div>
        </section>
      </div>
    );
  }

  const offer: Offer | undefined = run.published ? publicOffers().find((o) => o.id === run.id) : undefined;
  const win = windowStatus(run, today || run.startDate);
  const phase: Phase = !today ? "upcoming" : win === "expired" ? "expired" : win === "active" && !offer ? "draft" : win;
  const target = today ? countdownTarget(run, today) : null;
  const left = today ? daysBetween(today, run.endDate) + 1 : 0;
  const span = daysBetween(run.startDate, run.endDate) + 1;
  const otherRuns = runs.filter((r) => r.id !== run.id && r.startDate > run.startDate).slice(0, 1);
  const cat = OFFER_CATEGORIES.find((c) => c.id === def.category);
  const claimable = phase === "active" && !!offer;

  const steps: { t: string; d: string }[] = claimable
    ? [{ t: "Read the terms", d: "The terms below are the ones the Lead27 team confirmed for this offer." }, { t: "Check your plan", d: `${offer!.plan ? `This offer is for the ${offer!.plan} plan.` : "Compare the plans and pick the one that fits."}` }, { t: "Claim it", d: "Use Claim This Offer to see how it applies on the pricing page, or book a demo to talk it through." }]
    : [{ t: "Check back here", d: phase === "expired" ? "This campaign has ended. The next run appears on this page when its dates are set." : "This page updates by itself the moment the offer is announced or the campaign starts." }, { t: "Compare the plans", d: "The Free plan costs nothing and needs no card. Paid plans are priced on the pricing page." }, { t: "Ask the team", d: "If you want to know whether an offer is planned, send a message and the Lead27 team will reply." }];

  return (
    <div className="od" style={style} data-phase={phase}>
      <section className="od-hero" aria-labelledby="od-h">
        <i className="dh-lights" aria-hidden="true" />
        <span className="dh-orb dh-orb-a" aria-hidden="true" /><span className="dh-orb dh-orb-b" aria-hidden="true" />
        <div className="od-wrap od-hero-grid">
          <div className="od-hero-main">
            {crumbs}
            <p className="od-chips"><span className="od-chip" data-status={phase}><i aria-hidden="true" />{LABEL[phase]}</span><span className="od-occasion">{def.occasion}</span></p>
            <h1 id="od-h">{offer?.name ?? def.name}</h1>
            <p className="od-lead">
              {offer ? offer.description : phase === "expired" ? `The ${def.name} campaign ran ${short(run.startDate)} to ${fmt(run.endDate)} and has ended.` : `${def.name} is on the Lead27 calendar for ${short(run.startDate)} to ${fmt(run.endDate)}. The offer itself has not been announced yet, so nothing is on offer until it is.`}
            </p>
            {offer?.discountPercent ? <p className="od-disc"><b>{offer.discountPercent}%</b><span>OFF</span></p> : offer?.benefit ? <p className="od-benefit">{offer.benefit}</p> : null}
            <div className="od-actions">
              {claimable ? <Link className="dh-btn dh-btn-light" href={pub(OFFERS_HREF)}>Claim This Offer</Link> : <Link className="dh-btn dh-btn-light" href={pub(PRICING_HREF)}>View Plans</Link>}
              <button type="button" className="dh-btn dh-btn-outline" onClick={openBookDemo}>Book a Demo</button>
              <Share title={offer?.name ?? def.name} />
            </div>
          </div>
          <aside className="od-time" aria-label="Campaign timing">
            {phase === "expired" ? (
              <>
                <p className="od-time-label">Campaign ended</p>
                <p className="od-time-big">{fmt(run.endDate)}</p>
                <Link className="dh-btn dh-btn-outline" href={pub("/live-deals")}>See Current Offers</Link>
              </>
            ) : target ? (
              <>
                <p className="od-time-label">{target.kind === "starts" ? "Starts in" : left === 1 ? "Last day, ends tonight" : "Ends in"}</p>
                <Clock to={target.to} label={target.kind === "starts" ? "Time until this campaign starts" : "Time left in this campaign"} />
                {target.kind === "ends" && <div className="od-bar" role="img" aria-label={`${plural(left, "day")} left of ${plural(span, "day")}`}><i style={{ width: `${Math.min(100, Math.max(4, Math.round(((span - left + 1) / span) * 100)))}%` }} /></div>}
              </>
            ) : <p className="od-time-label">Checking dates…</p>}
          </aside>
        </div>
      </section>

      <div className="od-wrap od-body">
        <ul className="od-facts" aria-label="Offer at a glance">
          <li><Ico d={I.tag} /><span>Status</span><b>{LABEL[phase]}</b></li>
          <li><Ico d={I.cal} /><span>Starts</span><b>{fmt(run.startDate)}</b></li>
          <li><Ico d={I.cal} /><span>Ends</span><b>{fmt(run.endDate)}</b></li>
          <li><Ico d={I.user} /><span>Plan</span><b>{offer ? offer.plan ?? "All plans" : "To be announced"}</b></li>
        </ul>

        <div className="od-cols">
          <section className="od-sec" aria-labelledby="od-details">
            <h2 id="od-details"><Ico d={I.info} />Offer details</h2>
            {offer ? (
              <>
                {offer.benefit && <p className="od-strong">{offer.benefit}</p>}
                <p>{offer.description}</p>
                <p className="od-note">Category: {cat?.name ?? def.category}. Everything on this page matches the offer on the Live Deals list and the pricing page.</p>
              </>
            ) : (
              <div className="od-empty"><p><b>{phase === "expired" ? "This campaign has ended." : "No offer has been announced for this campaign yet."}</b></p><p>The Lead27 team publishes an offer only after it is confirmed, so no discount, benefit or price is shown here. When it is announced it appears on this page and on the pricing page automatically.</p></div>
            )}
          </section>

          <section className="od-sec" aria-labelledby="od-terms">
            <h2 id="od-terms"><Ico d={I.file} />Terms and conditions</h2>
            {offer?.terms ? <p>{offer.terms}</p> : <p className="od-muted">{phase === "expired" ? "No terms were published for this campaign." : "Terms are published together with the offer. Until then no terms apply, because there is no offer."}</p>}
          </section>

          <section className="od-sec" aria-labelledby="od-elig">
            <h2 id="od-elig"><Ico d={I.clock} />Eligibility and validity</h2>
            <dl className="od-dl">
              <div><dt>Valid</dt><dd>{fmt(run.startDate)} to {fmt(run.endDate)}, both days included. {plural(span, "day")} in all. Dates follow India time.</dd></div>
              <div><dt>Applies to</dt><dd>{offer ? (offer.plan ? `The ${offer.plan} plan.` : "All plans, unless the terms say otherwise.") : "Stated with the offer, once it is announced."}</dd></div>
              <div><dt>Eligibility</dt><dd>{offer ? "As set out in the terms above." : "Stated with the offer, once it is announced."}</dd></div>
              {otherRuns[0] && <div><dt>Next run</dt><dd>{short(otherRuns[0].startDate)} to {fmt(otherRuns[0].endDate)}, if the offer is repeated.</dd></div>}
            </dl>
          </section>

          <section className="od-sec" aria-labelledby="od-how">
            <h2 id="od-how">{claimable ? "How to claim this offer" : "What you can do now"}</h2>
            <ol className="od-steps">{steps.map((s, i) => <li key={s.t}><b>{i + 1}</b><div><h3>{s.t}</h3><p>{s.d}</p></div></li>)}</ol>
          </section>
        </div>

        <section className="od-cta" aria-label="Get started">
          <div><h2>{claimable ? "Ready to claim it?" : "Start with Lead27 today"}</h2><p>{claimable ? "The offer runs until " + fmt(run.endDate) + "." : "The Free plan has 3 scrape queries, website enrichment and CSV export, with no credit card needed."}</p></div>
          <div className="od-actions">
            {claimable ? <Link className="dh-btn dh-btn-light" href={pub(OFFERS_HREF)}>Claim This Offer</Link> : <Link className="dh-btn dh-btn-light" href={pub(PRICING_HREF)}>View Plans</Link>}
            <Link className="dh-btn dh-btn-outline" href={pub("/product/contact")}>Ask The Team</Link>
          </div>
        </section>

        {today && <Related run={run} today={today} />}
        <p className="od-back"><Link href={pub("/live-deals")}>← Back to all offers</Link></p>
      </div>
    </div>
  );
}
