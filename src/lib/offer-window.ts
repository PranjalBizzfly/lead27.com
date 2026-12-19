/* Date logic for an offer's own page. Pure and import-free so it can be tested.
   Dates are YYYY-MM-DD in India time (IST), the same clock the rest of the offers system uses. */

export type WindowStatus = "active" | "upcoming" | "expired";
export interface DateWindow { startDate: string; endDate: string }

export const windowStatus = (w: DateWindow, today: string): WindowStatus => (today < w.startDate ? "upcoming" : today > w.endDate ? "expired" : "active");

/** The run of a campaign to show: the current one, else the next one, else (all over) the latest. */
export function pickRun<T extends DateWindow>(runs: readonly T[], today: string): T | undefined {
  const sorted = [...runs].sort((a, b) => a.startDate.localeCompare(b.startDate));
  return sorted.find((r) => r.endDate >= today) ?? sorted[sorted.length - 1];
}

/** The moment a day starts / ends in India time, as epoch milliseconds. */
export const startOfDayIst = (date: string) => Date.parse(`${date}T00:00:00+05:30`);
export const endOfDayIst = (date: string) => Date.parse(`${date}T23:59:59+05:30`);

/** What the countdown counts to: the start of an upcoming offer, the last second of a running one, nothing once it is over. */
export function countdownTarget(w: DateWindow, today: string): { to: number; kind: "starts" | "ends" } | null {
  const s = windowStatus(w, today);
  return s === "upcoming" ? { to: startOfDayIst(w.startDate), kind: "starts" } : s === "active" ? { to: endOfDayIst(w.endDate), kind: "ends" } : null;
}

export function splitDuration(ms: number): { d: number; h: number; m: number; s: number } {
  const t = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(t / 86400), h: Math.floor(t / 3600) % 24, m: Math.floor(t / 60) % 60, s: t % 60 };
}
