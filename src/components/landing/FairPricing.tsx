"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import "./fair-pricing.css";

/* Fair Pricing section of the pricing page (between the plan cards and the Offers section).
   Every statement comes from information already published on this site:
   - plan names, monthly prices and inclusions: the PLANS passed in (the cards above);
   - "no hidden fees" and the "plan runs to the end of the period you paid for" wording: the pricing page intro;
   - "no credit card" on the Free plan: the welcome popup;
   - country-based pricing and the rule that country pricing is not combined with other promotions: the Fair Pricing page.
   No percentages, guarantees or refund terms are stated because none are approved. */

type PlanLite = { id: string; name: string; monthlyPrice: number; currency: string; features: string[]; featured: boolean };

const I = (d: string) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const money = (n: number, c: string) => (n === 0 ? "Free" : new Intl.NumberFormat("en-IN", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n));

export function FairPricing({ plans }: { plans: PlanLite[] }) {
  const paid = plans.filter((p) => p.monthlyPrice > 0);
  const free = plans.find((p) => p.monthlyPrice === 0);
  const max = Math.max(1, ...plans.map((p) => p.monthlyPrice));
  const list = plans.map((p) => `${p.name} ${p.monthlyPrice === 0 ? "₹0" : money(p.monthlyPrice, p.currency)}`).join(", ");

  const pillars: { icon: string; title: string; body: string }[] = [
    { icon: "M3 6h18M3 12h18M3 18h12", title: "Prices You Can See", body: `Every plan shows its monthly price up front: ${list}. No quote call is needed to find out what a plan costs.` },
    { icon: "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z", title: "No Hidden Fees", body: "Choose a plan, scale as you grow. The price on the plan card is the price of the plan." },
    { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Clear Inclusions", body: "Each plan lists exactly what it includes, side by side, so you can compare before you choose." },
    { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Your Paid Period Is Yours", body: "Cancel before renewal and your plan runs to the end of the period you paid for." },
    ...(free ? [{ icon: "M20 12v8H4v-8M2 7h20v5H2zM12 22V7", title: "Start Free", body: `The ${free.name} plan costs nothing and needs no credit card, so you can try Lead27 before paying.` }] : []),
    { icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20", title: "Fairer By Country", body: "Our Fair Pricing looks at the country your business is based in. Rates are confirmed with the team." },
  ];

  return (
    <section id="fair-pricing" className="fpx" aria-labelledby="fpx-h">
      <div className="fpx-bg" aria-hidden="true"><i /><i /><i /></div>
      <div className="fpx-inner">
        <div className="fpx-copy">
          <span className="fpx-eyebrow"><i aria-hidden="true" />Fair Pricing</span>
          <h3 id="fpx-h">Pricing that stays <span className="fpx-grad">honest and simple</span></h3>
          <p>We would rather you understand what you are buying than be surprised later. Here is how pricing works at Lead27.</p>

          <div className="fpx-ladder" role="img" aria-label={`Monthly price by plan: ${list}`}>
            {plans.map((p, i) => (
              <div key={p.id} className="fpx-rung" data-featured={p.featured} style={{ "--w": `${Math.max(6, Math.round((p.monthlyPrice / max) * 100))}%`, "--i": i } as CSSProperties}>
                <span className="fpx-rung-name">{p.name}</span>
                <span className="fpx-bar"><i /></span>
                <b>{money(p.monthlyPrice, p.currency)}{p.monthlyPrice > 0 && <small>/mo</small>}</b>
              </div>
            ))}
          </div>
          <p className="fpx-foot">{paid.length} paid {paid.length === 1 ? "plan" : "plans"}{free ? " and a free plan" : ""}. Monthly list prices in {plans[0]?.currency ?? "INR"}.</p>

          <div className="fpx-actions">
            <Link className="lpx-btn lpx-btn-primary" href="/pricing/fair-price-guarantee">Read About Fair Pricing</Link>
            <a className="lpx-btn lpx-btn-ghost" href="#pricing-offers">See Offers</a>
          </div>
        </div>

        <ul className="fpx-grid">
          {pillars.map((p, i) => (
            <li key={p.title} className="fpx-card" style={{ "--i": i } as CSSProperties}>
              <span className="fpx-ico">{I(p.icon)}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
