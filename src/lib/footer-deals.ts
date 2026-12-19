/* Date logic for the footer: which deals to list, and the copyright year. Pure functions with no imports, so the footer, the
   Offers page and the tests all use the same rules.

   Dates are plain YYYY-MM-DD strings and "today" is the date in India (IST), passed in by the caller. Strings of that shape
   compare correctly as text, there is no time-of-day or timezone arithmetic, and the server and the browser agree. */

export type DealWindow = { id: string; name: string; /** First day, inclusive. */ startDate: string; /** Last day, inclusive. */ endDate: string };
export type DealStatus = "live" | "upcoming";
export type FooterDeal<T extends DealWindow> = T & { status: DealStatus; daysToStart: number };

const ISO = /^\d{4}-\d{2}-\d{2}$/;
export const isIsoDate = (s: unknown): s is string => typeof s === "string" && ISO.test(s) && !Number.isNaN(Date.parse(s + "T00:00:00Z"));
const dayNumber = (s: string) => Math.round(Date.parse(s + "T00:00:00Z") / 86400000);

/** Today's calendar date in India (YYYY-MM-DD) for a timestamp in milliseconds. IST is UTC+5:30 with no daylight saving. */
export const istDateOf = (ms: number) => new Date(ms + 330 * 60000).toISOString().slice(0, 10);
/** The calendar year in India for a timestamp: the copyright year. Rolls over at midnight IST on 1 January. */
export const istYearOf = (ms: number) => Number(istDateOf(ms).slice(0, 4));

export interface PickOptions {
  /** Most live deals to list. Default 3. */
  liveMax?: number;
  /** Most deals to list in all, live plus upcoming. Default 5. */
  total?: number;
  /** Fewest upcoming deals to show even when several are live. Default 2. */
  upcomingMin?: number;
  /** Most upcoming deals to show. Default 3. */
  upcomingMax?: number;
}

/**
 * The footer's deal list for one day:
 *  1. expired deals (endDate < today) and malformed ones are dropped;
 *  2. live deals (startDate <= today <= endDate) come first, the one ending soonest at the top;
 *  3. then the next upcoming deals (startDate > today) by start date, so the list is never only "what already started".
 * A deal id is listed once. Returns [] when `today` is not a valid date (for example before the page has read the clock).
 */
export function pickFooterDeals<T extends DealWindow>(items: readonly T[], today: string, opts: PickOptions = {}): FooterDeal<T>[] {
  if (!isIsoDate(today)) return [];
  const { liveMax = 3, total = 5, upcomingMin = 2, upcomingMax = 3 } = opts;
  const seen = new Set<string>();
  const live: FooterDeal<T>[] = [];
  const upcoming: FooterDeal<T>[] = [];
  const t = dayNumber(today);
  for (const d of items) {
    if (!d || seen.has(d.id) || !isIsoDate(d.startDate) || !isIsoDate(d.endDate) || d.startDate > d.endDate) continue;
    if (d.endDate < today) continue; // expired
    seen.add(d.id);
    if (d.startDate <= today) live.push({ ...d, status: "live", daysToStart: 0 });
    else upcoming.push({ ...d, status: "upcoming", daysToStart: dayNumber(d.startDate) - t });
  }
  live.sort((a, b) => a.endDate.localeCompare(b.endDate) || a.startDate.localeCompare(b.startDate) || a.name.localeCompare(b.name));
  upcoming.sort((a, b) => a.startDate.localeCompare(b.startDate) || a.endDate.localeCompare(b.endDate) || a.name.localeCompare(b.name));
  const shownLive = live.slice(0, liveMax);
  const upcomingCount = Math.min(upcomingMax, Math.max(upcomingMin, total - shownLive.length));
  return [...shownLive, ...upcoming.slice(0, upcomingCount)];
}
