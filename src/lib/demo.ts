/*
 * Book A Demo: settings and the slot / date checks shared by the popup and the API route.
 *
 * ASSUMPTION TO CONFIRM: the sales team's real demo hours were not supplied. Until they are, the popup offers weekday
 * slots between `open` and `lastStart` on the visitor's own clock, so nobody is offered 3 a.m. A request is a PREFERENCE:
 * the team confirms the final time by email. Change availability here only.
 */
export const DEMO = {
  /** First and last slot start, 24-hour "HH:MM" in the visitor's time zone. */
  open: "09:00",
  lastStart: "17:30",
  slotMinutes: 30,
  /** 0 = Sunday ... 6 = Saturday. */
  days: [1, 2, 3, 4, 5],
  /** A slot must start at least this many minutes from now. */
  leadMinutes: 30,
  /** How far ahead a demo can be requested. */
  maxDaysAhead: 90,
  durationLabel: "30 minutes",
} as const;

export const DEMO_EVENT = "l27:book-demo";
export const openBookDemo = () => window.dispatchEvent(new Event(DEMO_EVENT));

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const pad = (n: number) => String(n).padStart(2, "0");

export const isValidZone = (z: string) => { try { new Intl.DateTimeFormat("en", { timeZone: z }); return !!z; } catch { return false; } };

/** Today's date (YYYY-MM-DD) in a time zone. */
export const todayIn = (zone: string, now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

/** Date and time (YYYY-MM-DD, HH:MM) that an instant shows on the clock of a zone. */
export function partsIn(zone: string, at: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(at).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

export function weekday(date: string): number | null {
  const m = DATE_RE.exec(date);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const probe = new Date(Date.UTC(y, mo - 1, d));
  return probe.getUTCFullYear() === y && probe.getUTCMonth() === mo - 1 && probe.getUTCDate() === d ? probe.getUTCDay() : null;
}

export const addDays = (date: string, n: number) => { const m = DATE_RE.exec(date)!; return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n)).toISOString().slice(0, 10); };

export interface Slot { time: string; label: string; available: boolean }

/** The browser's slots for a date on the visitor's own clock (client only). */
export function slotsFor(date: string, now = new Date()): Slot[] {
  const dow = weekday(date);
  if (dow == null || !(DEMO.days as readonly number[]).includes(dow)) return [];
  const [y, mo, d] = date.split("-").map(Number);
  const out: Slot[] = [];
  for (let t = toMin(DEMO.open); t <= toMin(DEMO.lastStart); t += DEMO.slotMinutes) {
    const at = new Date(y, mo - 1, d, Math.floor(t / 60), t % 60);
    out.push({ time: `${pad(Math.floor(t / 60))}:${pad(t % 60)}`, label: at.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }), available: at.getTime() >= now.getTime() + DEMO.leadMinutes * 60000 });
  }
  return out;
}

/** The next date on or after `from` that is a working day with at least one bookable slot. */
export function nextBookableDate(from: string, now = new Date()): string {
  let d = from;
  for (let i = 0; i <= DEMO.maxDaysAhead; i++, d = addDays(d, 1)) if (slotsFor(d, now).some((x) => x.available)) return d;
  return from;
}

export const dateError = (date: string): string | null => {
  if (!date) return "Choose a preferred date.";
  const dow = weekday(date);
  if (dow == null) return "Enter a valid date.";
  if (!(DEMO.days as readonly number[]).includes(dow)) return "Demos run on weekdays. Choose a Monday to Friday date.";
  return null;
};
export const timeError = (time: string): string | null => {
  if (!time) return "Choose a preferred time.";
  if (!TIME_RE.test(time)) return "Choose one of the listed times.";
  const m = toMin(time);
  return m < toMin(DEMO.open) || m > toMin(DEMO.lastStart) || (m - toMin(DEMO.open)) % DEMO.slotMinutes ? "Choose one of the listed times." : null;
};

/** Server check: the chosen date/time must be a real future instant in range and match what the zone's clock shows. */
export function validateWhen(p: { date: string; time: string; timezone: string; startsAt: string }, now = new Date()): string | null {
  if (!isValidZone(p.timezone)) return "Choose a time zone.";
  const at = new Date(p.startsAt);
  if (Number.isNaN(at.getTime())) return "Choose a date and time.";
  const parts = partsIn(p.timezone, at);
  if (parts.date !== p.date || parts.time !== p.time) return "The date and time do not match. Choose them again.";
  if (at.getTime() < now.getTime() + DEMO.leadMinutes * 60000 - 60000) return "That time has already passed or is too soon. Choose a later time.";
  if (p.date > addDays(todayIn(p.timezone, now), DEMO.maxDaysAhead)) return `Choose a date within the next ${DEMO.maxDaysAhead} days.`;
  return null;
}
