/* Offers: the one place offers are managed, scheduled by calendar date. Verified offers only.

   TWO SOURCES, one display:
   1. CAMPAIGNS (src/content/campaigns.ts): the yearly calendar of occasions (Christmas, New Year, Republic Day, Holi,
      Diwali, Black Friday...). Each has fixed dates that repeat every year by themselves, for example Christmas Special runs
      15 to 31 December. Add the approved offer for a campaign in CAMPAIGN_CONTENT and it starts on its first day, ends on its
      last, and the banner then moves on to the next campaign. Until an offer is written, a campaign only appears in the
      calendar as "Offer details coming soon". Nothing is invented.
   2. OFFERS below: hand-written one-off offers, and an optional live feed (see "Live data").
   Status is worked out from today's date in India, so offers switch on and off by themselves with no deploy.
   Never add a discount, price, date or claim that the Lead27 team has not confirmed. */
import { useSyncExternalStore } from "react";
import { CAMPAIGN_OFFERS, SAMPLE_MODE } from "./campaigns";
import type { OfferThemeId } from "./offer-themes";

export type OfferCategoryId = "seasonal" | "festival" | "yearly" | "special" | "limited";

export const OFFER_CATEGORIES: { id: OfferCategoryId; name: string; singular: string; blurb: string }[] = [
  { id: "seasonal", name: "Seasonal Offers", singular: "seasonal", blurb: "Offers tied to a season of the year." },
  { id: "festival", name: "Festival Offers", singular: "festival", blurb: "Offers that run around festivals and holidays." },
  { id: "yearly", name: "Yearly Offers", singular: "yearly", blurb: "Offers that come back once a year or reward a year-long plan." },
  { id: "special", name: "Special Offers", singular: "special", blurb: "One-off offers for a specific audience or occasion." },
  { id: "limited", name: "Limited-Time Offers", singular: "limited-time", blurb: "Short offers with a hard end date." },
];

export interface Offer {
  id: string;
  category: OfferCategoryId;
  name: string;
  description: string;
  /** Plan it applies to, exactly as named on the pricing page (Free, Growth, Scale), or omit if it applies to all. */
  plan?: string;
  /** First and last day, inclusive, as YYYY-MM-DD. */
  startDate: string;
  endDate: string;
  /** The discount or benefit in the team's approved words, e.g. shown large on the banner. */
  benefit?: string;
  /** Whole-number discount percentage, only when the team has approved that exact figure (shown as "20% OFF"). Never guessed. */
  discountPercent?: number;
  /** Terms as confirmed by the team. */
  terms?: string;
  /** Seasonal look for the banner (set by campaigns). */
  theme?: OfferThemeId;
  /** Calendar occasion / campaign name this offer belongs to. */
  occasion?: string;
  campaignName?: string;
  /** Must be true before the offer appears anywhere. */
  verified: boolean;
}

/** Hand-written offers outside the calendar. EMPTY on purpose: no offer has been confirmed yet. */
export const OFFERS: Offer[] = [];

export type OfferStatus = "active" | "upcoming" | "expired";

/** Today's date in India (YYYY-MM-DD), so an offer that starts "on the 15th" starts at midnight IST. */
export const istDate = (ms: number) => new Date(ms + 330 * 60000).toISOString().slice(0, 10);

/** Testing only (NEXT_PUBLIC_OFFERS_SAMPLE=1): ?today=YYYY-MM-DD pretends it is that day. Never set on a real deployment. */
export function todayIso(): string {
  if (SAMPLE_MODE && typeof window !== "undefined") {
    const t = new URLSearchParams(window.location.search).get("today");
    if (t && /^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  }
  return istDate(Date.now());
}

export const offerStatus = (o: Pick<Offer, "startDate" | "endDate">, today: string): OfferStatus => (today < o.startDate ? "upcoming" : today > o.endDate ? "expired" : "active");

/** Everything that may be shown: confirmed manual / feed offers plus the published calendar campaigns. */
export const publicOffers = (): Offer[] => [...(remote ?? OFFERS).filter((o) => o.verified), ...CAMPAIGN_OFFERS];
export const activeOffers = (today: string) => publicOffers().filter((o) => offerStatus(o, today) === "active");

/** The offer the banner features: of those running, the one that ends first (the most urgent). */
export const featuredOffer = (today: string): Offer | undefined => activeOffers(today).sort((a, b) => a.endDate.localeCompare(b.endDate) || a.startDate.localeCompare(b.startDate))[0];

/** Whole days between two YYYY-MM-DD dates (b - a). */
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);

/* ---------- Live data ----------
   - useToday() re-checks the date every minute and when the tab is shown again, so an offer goes from upcoming to active to
     expired by itself while a visitor is on the page (no reload, no redeploy). The banner changes with it.
   - Optional feed: set NEXT_PUBLIC_OFFERS_URL to a JSON URL that returns an array of offers (same fields as Offer, dates as
     YYYY-MM-DD). It is read on load and every 5 minutes; malformed or unverified items are dropped. If unset or unreachable,
     OFFERS above is used. */
let remote: Offer[] | null = null;
let version = 0;
const listeners = new Set<() => void>();
const emit = () => { version++; listeners.forEach((l) => l()); };
const CATS = new Set<string>(OFFER_CATEGORIES.map((c) => c.id));
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const valid = (o: unknown): o is Offer => {
  const x = o as Offer;
  return !!x && typeof x.id === "string" && typeof x.name === "string" && typeof x.description === "string" && CATS.has(x.category) && ISO.test(x.startDate) && ISO.test(x.endDate) && x.startDate <= x.endDate && (x.discountPercent === undefined || (Number.isInteger(x.discountPercent) && x.discountPercent > 0 && x.discountPercent < 100)) && x.verified === true;
};
let started = false;
function startFeed() {
  const url = process.env.NEXT_PUBLIC_OFFERS_URL;
  if (started || !url || typeof window === "undefined") return;
  started = true;
  const pull = async () => {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      remote = (Array.isArray(data) ? data : Array.isArray(data?.offers) ? data.offers : []).filter(valid) as Offer[];
      emit();
    } catch { /* keep the last good list */ }
  };
  pull();
  window.setInterval(pull, 5 * 60 * 1000);
}

/** Re-renders the caller when the live feed delivers offers. Call once in any component that reads offers. */
export function useLiveOffers() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); startFeed(); return () => { listeners.delete(cb); }; },
    () => version,
    () => 0,
  );
}

/** Today's date (IST), refreshed every minute and whenever the tab becomes visible or focused.
    `serverFallback`: what to return while prerendering. The default reads the clock, which Next only allows inside a
    <Suspense> boundary; pass "" where the component sits in always-prerendered chrome (it then renders date-free first). */
export function useToday(serverFallback?: string) {
  return useSyncExternalStore(
    (cb) => {
      const t = window.setInterval(cb, 60000);
      document.addEventListener("visibilitychange", cb);
      window.addEventListener("focus", cb);
      return () => { window.clearInterval(t); document.removeEventListener("visibilitychange", cb); window.removeEventListener("focus", cb); };
    },
    todayIso,
    serverFallback === undefined ? todayIso : () => serverFallback,
  );
}
