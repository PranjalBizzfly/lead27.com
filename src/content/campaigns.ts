/*
 * Seasonal & festival campaign calendar.
 *
 * WHAT THIS FILE DOES
 *  - Lists every occasion we plan a campaign for and works out its start and end date for each year.
 *  - It does NOT contain any offer. A campaign only reaches visitors once the business has written its real offer in
 *    CAMPAIGN_CONTENT below (title, description, benefit, terms) and switched `enabled` on. Until then the calendar only
 *    shows the occasion's name with "Offer details coming soon", with no dates and no benefit. Nothing is invented.
 *  - Status (upcoming, active, expired) is worked out from the visitor's own date, so campaigns switch on and off by
 *    themselves with no deployment.
 *
 * DATES
 *  - Fixed-date occasions (Christmas, New Year, Republic Day, Independence Day, Valentine's Day) and the month-long
 *    campaigns repeat every year automatically. Black Friday (day after US Thanksgiving) and Cyber Monday are calculated.
 *  - Festival dates that follow a lunar or religious calendar change every year, so they are typed in FESTIVAL_DATES
 *    per year. The numbers there are PROVISIONAL starting points. Before enabling a festival campaign, check its dates
 *    against an official calendar, correct them, then add the year to VERIFIED_FESTIVAL_YEARS. A festival campaign whose
 *    year is not verified is never shown to visitors, even when enabled. A year with no entry has no campaign.
 *  - `before` and `after` are how many days the campaign runs before and after the festival day itself.
 *
 * TO PUBLISH A CAMPAIGN
 *  1. Verify the dates (festivals) and get the offer approved.
 *  2. Add an entry to CAMPAIGN_CONTENT keyed by the campaign id (every year) or `${id}-${year}` (one year only).
 *  3. Run `node scripts/offers-schedule.ts [YYYY-MM-DD]` to see what is live on a given day.
 *
 * TESTING
 *  Build or run with NEXT_PUBLIC_OFFERS_SAMPLE=1 to fill every campaign with clearly labelled SAMPLE content and to allow
 *  `?today=YYYY-MM-DD` on the page. Never set it on a real deployment.
 */
import type { Offer, OfferCategoryId } from "./offers";
import type { OfferThemeId } from "./offer-themes";

export const SAMPLE_MODE = process.env.NEXT_PUBLIC_OFFERS_SAMPLE === "1";

export type FestivalKey = "easter" | "sankranti" | "holi" | "eid" | "gudiPadwa" | "ugadi" | "rakhi" | "janmashtami" | "ganesh" | "navratri" | "dussehra" | "diwali";

/** PROVISIONAL festival dates (YYYY-MM-DD). Verify against an official calendar before enabling any festival campaign. */
export const FESTIVAL_DATES: Record<number, Partial<Record<FestivalKey, string>>> = {
  2026: {
    easter: "2026-04-05",
    sankranti: "2026-01-14",
    holi: "2026-03-04",
    eid: "2026-03-21",
    gudiPadwa: "2026-03-19",
    ugadi: "2026-03-19",
    rakhi: "2026-08-28",
    janmashtami: "2026-09-04",
    ganesh: "2026-09-14",
    navratri: "2026-10-11",
    dussehra: "2026-10-20",
    diwali: "2026-11-08",
  },
  2027: {
    easter: "2027-03-28",
    sankranti: "2027-01-14",
    holi: "2027-03-22",
    eid: "2027-03-10",
    gudiPadwa: "2027-04-07",
    ugadi: "2027-04-07",
    rakhi: "2027-08-17",
    janmashtami: "2027-08-25",
    ganesh: "2027-09-04",
    navratri: "2027-10-01",
    dussehra: "2027-10-10",
    diwali: "2027-10-29",
  },
};

/** Years whose festival dates above have been checked against an official calendar. Empty until someone does that. */
export const VERIFIED_FESTIVAL_YEARS: number[] = [];

export interface CampaignContent {
  enabled: boolean;
  /** The offer's own title, in the business's words. */
  title: string;
  description: string;
  /** The discount or benefit, exactly as approved. */
  benefit: string;
  /** Optional: the approved discount as a whole-number percentage (20 means "20% OFF"). Leave out unless the exact figure is approved. */
  discountPercent?: number;
  terms: string;
  /** Plan it applies to, named as on the pricing page (Free, Growth, Scale). Leave out for all plans. */
  plan?: string;
}

/** The approved Lead27 offers, keyed by campaign id (every year) or `${id}-${year}` (one year only).
    EMPTY ON PURPOSE: add an entry only when the team has approved the exact offer. Example (do not publish as is):
    "christmas-special": { enabled: true, title: "<offer title>", description: "<one line>", benefit: "<exact approved benefit>",
      terms: "<approved terms, including the dates>", plan: "Growth" }
    The campaign's dates come from the calendar below (Christmas Special runs 15 to 31 December every year), so once an
    entry exists it starts on the 15th by itself and ends on the 31st, and the banner then moves to the next campaign. */
export const CAMPAIGN_CONTENT: Record<string, CampaignContent> = {};

type Rule =
  | { kind: "fixed"; month: number; day: number; before: number; after: number }
  | { kind: "span"; from: [number, number]; to: [number, number] }
  | { kind: "festival"; key: FestivalKey; before: number; after: number }
  | { kind: "blackfriday"; before: number; after: number };

interface CampaignDef {
  id: string;
  name: string;
  /** The month the campaign belongs to, for the calendar tabs. */
  occasion: string;
  category: OfferCategoryId;
  theme: OfferThemeId;
  rule: Rule;
}

export const CAMPAIGN_DEFS: CampaignDef[] = [
  { id: "christmas-special", name: "Christmas Special", occasion: "Christmas", category: "festival", theme: "christmas", rule: { kind: "fixed", month: 12, day: 25, before: 10, after: 6 } },
  { id: "year-end-celebration", name: "Year-End Celebration", occasion: "Year end", category: "limited", theme: "newyear", rule: { kind: "span", from: [12, 26], to: [12, 31] } },
  { id: "new-year-special", name: "New Year Special", occasion: "New Year", category: "festival", theme: "newyear", rule: { kind: "span", from: [12, 29], to: [1, 3] } },
  { id: "new-year-campaign", name: "New Year Campaign", occasion: "New Year", category: "seasonal", theme: "newyear", rule: { kind: "span", from: [1, 1], to: [1, 10] } },
  { id: "makar-sankranti", name: "Makar Sankranti", occasion: "Makar Sankranti", category: "festival", theme: "festive", rule: { kind: "festival", key: "sankranti", before: 3, after: 1 } },
  { id: "republic-day", name: "Republic Day", occasion: "Republic Day", category: "festival", theme: "tricolor", rule: { kind: "fixed", month: 1, day: 26, before: 5, after: 0 } },
  { id: "valentines-special", name: "Valentine's Special", occasion: "Valentine's Day", category: "festival", theme: "valentine", rule: { kind: "span", from: [2, 7], to: [2, 14] } },
  { id: "business-partnership", name: "Business Partnership Campaign", occasion: "Partnerships", category: "limited", theme: "brand", rule: { kind: "span", from: [2, 15], to: [2, 28] } },
  { id: "holi-special", name: "Holi Special", occasion: "Holi", category: "festival", theme: "holi", rule: { kind: "festival", key: "holi", before: 5, after: 1 } },
  { id: "eid-special", name: "Eid Special", occasion: "Eid", category: "festival", theme: "spring", rule: { kind: "festival", key: "eid", before: 5, after: 1 } },
  { id: "spring-campaign", name: "Spring Campaign", occasion: "Spring", category: "seasonal", theme: "spring", rule: { kind: "span", from: [3, 10], to: [3, 31] } },
  { id: "gudi-padwa", name: "Gudi Padwa", occasion: "Gudi Padwa", category: "festival", theme: "festive", rule: { kind: "festival", key: "gudiPadwa", before: 3, after: 0 } },
  { id: "ugadi", name: "Ugadi", occasion: "Ugadi", category: "festival", theme: "festive", rule: { kind: "festival", key: "ugadi", before: 3, after: 0 } },
  { id: "new-financial-year", name: "New Financial Year Campaign", occasion: "Financial year", category: "limited", theme: "brand", rule: { kind: "span", from: [4, 1], to: [4, 15] } },
  { id: "summer-special", name: "Summer Special", occasion: "Summer", category: "seasonal", theme: "summer", rule: { kind: "span", from: [5, 1], to: [5, 31] } },
  { id: "mid-year-upgrade", name: "Mid-Year Business Upgrade", occasion: "Mid-year", category: "limited", theme: "brand", rule: { kind: "span", from: [6, 1], to: [6, 30] } },
  { id: "monsoon-campaign", name: "Monsoon Campaign", occasion: "Monsoon", category: "seasonal", theme: "monsoon", rule: { kind: "span", from: [7, 1], to: [8, 14] } },
  { id: "independence-day", name: "Independence Day", occasion: "Independence Day", category: "festival", theme: "tricolor", rule: { kind: "fixed", month: 8, day: 15, before: 5, after: 0 } },
  { id: "raksha-bandhan", name: "Raksha Bandhan", occasion: "Raksha Bandhan", category: "festival", theme: "festive", rule: { kind: "festival", key: "rakhi", before: 5, after: 0 } },
  { id: "janmashtami", name: "Janmashtami", occasion: "Janmashtami", category: "festival", theme: "festive", rule: { kind: "festival", key: "janmashtami", before: 3, after: 0 } },
  { id: "ganesh-chaturthi", name: "Ganesh Chaturthi", occasion: "Ganesh Chaturthi", category: "festival", theme: "festive", rule: { kind: "festival", key: "ganesh", before: 3, after: 9 } },
  { id: "business-growth", name: "Business Growth Campaign", occasion: "Business growth", category: "limited", theme: "brand", rule: { kind: "span", from: [9, 1], to: [9, 30] } },
  { id: "navratri", name: "Navratri", occasion: "Navratri", category: "festival", theme: "festive", rule: { kind: "festival", key: "navratri", before: 0, after: 8 } },
  { id: "dussehra", name: "Dussehra", occasion: "Dussehra", category: "festival", theme: "festive", rule: { kind: "festival", key: "dussehra", before: 3, after: 0 } },
  { id: "diwali-special", name: "Diwali Special", occasion: "Diwali", category: "festival", theme: "diwali", rule: { kind: "festival", key: "diwali", before: 7, after: 2 } },
  { id: "singles-day", name: "11.11 Singles' Day", occasion: "Singles' Day", category: "limited", theme: "blackfriday", rule: { kind: "fixed", month: 11, day: 11, before: 3, after: 0 } },
  { id: "boxing-day", name: "Boxing Day", occasion: "Boxing Day", category: "festival", theme: "christmas", rule: { kind: "fixed", month: 12, day: 26, before: 0, after: 0 } },
  { id: "easter-offers", name: "Easter Offers", occasion: "Easter", category: "festival", theme: "spring", rule: { kind: "festival", key: "easter", before: 5, after: 1 } },
  { id: "halloween-offers", name: "Halloween Offers", occasion: "Halloween", category: "seasonal", theme: "festive", rule: { kind: "fixed", month: 10, day: 31, before: 7, after: 0 } },
  { id: "black-friday", name: "Black Friday", occasion: "Black Friday", category: "limited", theme: "blackfriday", rule: { kind: "blackfriday", before: 3, after: 0 } },
  { id: "cyber-monday", name: "Cyber Monday", occasion: "Cyber Monday", category: "limited", theme: "blackfriday", rule: { kind: "blackfriday", before: -1, after: 3 } },
];

/* ---------- dates (UTC arithmetic on YYYY-MM-DD, so no time-zone drift) ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
const toTs = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
export const addDays = (s: string, n: number) => new Date(toTs(s) + n * 86400000).toISOString().slice(0, 10);

/** The Friday after US Thanksgiving (fourth Thursday of November). */
export function blackFridayOf(year: number): string {
  const firstDow = new Date(Date.UTC(year, 10, 1)).getUTCDay();
  const firstThursday = 1 + ((4 - firstDow + 7) % 7);
  return addDays(ymd(year, 11, firstThursday + 21), 1);
}

function windowFor(rule: Rule, year: number): { start: string; end: string; lunar: boolean } | null {
  switch (rule.kind) {
    case "fixed": {
      const day = ymd(year, rule.month, rule.day);
      return { start: addDays(day, -rule.before), end: addDays(day, rule.after), lunar: false };
    }
    case "span": {
      const [fm, fd] = rule.from;
      const [tm, td] = rule.to;
      return { start: ymd(year, fm, fd), end: ymd(tm < fm ? year + 1 : year, tm, td), lunar: false };
    }
    case "festival": {
      const day = FESTIVAL_DATES[year]?.[rule.key];
      return day ? { start: addDays(day, -rule.before), end: addDays(day, rule.after), lunar: true } : null;
    }
    case "blackfriday": {
      const day = blackFridayOf(year);
      return { start: addDays(day, -rule.before), end: addDays(day, rule.after), lunar: false };
    }
  }
}

/* ---------- instances ---------- */

export interface Campaign {
  /** `${definition id}-${year}` */
  id: string;
  defId: string;
  name: string;
  occasion: string;
  category: OfferCategoryId;
  theme: OfferThemeId;
  year: number;
  startDate: string;
  endDate: string;
  /** Depends on a festival date that someone has to verify. */
  lunar: boolean;
  /** The dates can be trusted: not a festival date, or that year has been verified. Unverified dates are never used publicly. */
  datesVerified: boolean;
  /** True only when the real offer is configured, enabled and (for festivals) the year's dates are verified. */
  published: boolean;
  content?: CampaignContent;
}

const SAMPLE_CONTENT = (name: string): CampaignContent => ({
  enabled: true,
  title: `SAMPLE: ${name}`,
  description: "Draft sample campaign used only to test the offers calendar. It is not a real offer.",
  benefit: "Sample benefit, not a real discount",
  terms: "Sample terms. Replace with the approved terms before this campaign is published.",
});

/** Last year to this year plus four, worked out when the page loads, so fixed-date campaigns keep repeating with no edit. */
export const CAMPAIGN_YEARS: number[] = Array.from({ length: 6 }, (_, i) => new Date().getUTCFullYear() - 1 + i);

export interface BuildOptions {
  years?: number[];
  content?: Record<string, CampaignContent>;
  verifiedYears?: number[];
  sample?: boolean;
}

/** Works out every campaign for the given years. Pure: the options exist so the rules can be tested. */
export function buildCampaigns(o: BuildOptions = {}): Campaign[] {
  const years = o.years ?? CAMPAIGN_YEARS;
  const contentMap = o.content ?? CAMPAIGN_CONTENT;
  const verifiedYears = o.verifiedYears ?? VERIFIED_FESTIVAL_YEARS;
  const sampleMode = o.sample ?? SAMPLE_MODE;
  const out: Campaign[] = [];
  for (const year of years) {
    for (const def of CAMPAIGN_DEFS) {
      const w = windowFor(def.rule, year);
      if (!w) continue;
      const id = `${def.id}-${year}`;
      const content = sampleMode ? SAMPLE_CONTENT(def.name) : (contentMap[id] ?? contentMap[def.id]);
      const complete = !!content && content.enabled && !!content.title && !!content.description && !!content.benefit && !!content.terms;
      const verified = sampleMode || !w.lunar || verifiedYears.includes(year);
      out.push({
        id,
        defId: def.id,
        name: def.name,
        occasion: def.occasion,
        category: def.category,
        theme: def.theme,
        year,
        startDate: w.start,
        endDate: w.end,
        lunar: w.lunar,
        datesVerified: verified,
        published: complete && verified,
        content: complete ? content : undefined,
      });
    }
  }
  return out.sort((a, b) => a.startDate.localeCompare(b.startDate) || a.endDate.localeCompare(b.endDate));
}

/** Every campaign of every year, drafts included (for the calendar and the staff schedule). */
export const ALL_CAMPAIGNS: Campaign[] = buildCampaigns();

/** The published campaigns as offers, so they use the same status and display logic as every other offer. */
export const campaignOffers = (campaigns: Campaign[]): Offer[] => campaigns.filter((c) => c.published && c.content).map((c) => ({
  id: c.id,
  category: c.category,
  name: c.content!.title,
  description: c.content!.description,
  startDate: c.startDate,
  endDate: c.endDate,
  plan: c.content!.plan,
  benefit: c.content!.benefit,
  discountPercent: c.content!.discountPercent,
  theme: c.theme,
  campaignName: c.name,
  occasion: c.occasion,
  terms: c.content!.terms,
  verified: true,
}));

export const CAMPAIGN_OFFERS: Offer[] = campaignOffers(ALL_CAMPAIGNS);

/** Campaigns whose window touches the given month (month 1-12). */
export function campaignsInMonth(year: number, month: number): Campaign[] {
  const first = ymd(year, month, 1);
  const last = addDays(ymd(month === 12 ? year + 1 : year, month === 12 ? 1 : month + 1, 1), -1);
  return ALL_CAMPAIGNS.filter((c) => c.startDate <= last && c.endDate >= first);
}

/** What the calendar strip shows: the next campaigns from `today` (one per campaign), whether or not an offer is published. */
export interface CalendarItem { id: string; name: string; occasion: string; category: OfferCategoryId; theme: OfferThemeId; startDate: string; endDate: string; live: boolean; daysToStart: number; published: boolean; title?: string }
export function upcomingCampaigns(today: string, count = 4): CalendarItem[] {
  const seen = new Set<string>();
  const out: CalendarItem[] = [];
  for (const c of ALL_CAMPAIGNS) {
    if (c.endDate < today || seen.has(c.defId) || !c.datesVerified) continue;
    seen.add(c.defId);
    out.push({ id: c.id, name: c.name, occasion: c.occasion, category: c.category, theme: c.theme, startDate: c.startDate, endDate: c.endDate, live: c.startDate <= today, daysToStart: Math.round((toTs(c.startDate) - toTs(today)) / 86400000), published: c.published, title: c.content?.title });
  }
  return out.slice(0, count);
}
