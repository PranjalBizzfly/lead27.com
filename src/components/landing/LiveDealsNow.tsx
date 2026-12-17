"use client";

import Link from "next/link";
import { upcomingCampaigns } from "@/content/campaigns";
import { useToday } from "@/content/offers";
import { OFFERS_HREF } from "@/lib/offer";
import { usePub } from "@/lib/public-path";

/* Top of the Live Deals page: what is on now and what is next, read from the same campaign calendar as the pricing-page
   Offers section, the banner and the offer popup. No offer details are shown until the team has confirmed them. */
const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export function LiveDealsNow() {
  const today = useToday();
  const pub = usePub();
  const items = upcomingCampaigns(today, 4);
  if (!items.length) return null;
  return (
    <div className="glass mb-10 rounded-2xl p-5 sm:p-8" aria-labelledby="ldn-h">
      <h2 id="ldn-h" className="font-display text-xl font-bold text-ink sm:text-2xl">Now and next</h2>
      <p className="mt-1 text-sm text-muted">From the Lead27 offer calendar. Dates are the campaign windows; offer details appear here once they are confirmed.</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((c) => (
          <li key={c.id} className="rounded-xl border border-line bg-surface-2/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-brass">{c.live ? "On now" : c.daysToStart === 0 ? "Starts today" : `Starts in ${c.daysToStart} ${c.daysToStart === 1 ? "day" : "days"}`}</p>
            <p className="mt-1 font-semibold text-ink">{c.name}</p>
            <p className="text-sm text-muted">{fmt(c.startDate)} to {fmt(c.endDate)} · {c.published ? c.title : "Offer details coming soon"}</p>
          </li>
        ))}
      </ul>
      <Link href={pub(OFFERS_HREF)} className="mt-5 inline-block text-sm font-semibold text-brass underline underline-offset-4">See the full offer calendar</Link>
    </div>
  );
}
