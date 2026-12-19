import test from "node:test";
import assert from "node:assert/strict";
import { DEAL_ALIASES, dealPath, dealSlug, defForSlug, slugOf } from "../src/content/offer-slugs.ts";
import { countdownTarget, endOfDayIst, pickRun, splitDuration, startOfDayIst, windowStatus } from "../src/lib/offer-window.ts";

const DEFS = [
  { id: "christmas-special", name: "Christmas Special" },
  { id: "new-year-special", name: "New Year Special" },
  { id: "black-friday", name: "Black Friday" },
  { id: "cyber-monday", name: "Cyber Monday" },
  { id: "singles-day", name: "11.11 Singles' Day" },
  { id: "republic-day", name: "Republic Day" },
];

test("existing addresses keep working and map to the right campaign", () => {
  assert.equal(defForSlug("christmas", DEFS)?.id, "christmas-special");
  assert.equal(defForSlug("new-year", DEFS)?.id, "new-year-special");
  assert.equal(defForSlug("black-friday", DEFS)?.id, "black-friday");
  assert.equal(defForSlug("cyber-monday", DEFS)?.id, "cyber-monday");
  assert.equal(defForSlug("11-11-singles-day", DEFS)?.id, "singles-day");
  assert.equal(defForSlug("republic-day", DEFS)?.id, "republic-day");
  assert.equal(defForSlug("anniversary", DEFS), undefined, "pages with no campaign are not offer pages");
});

test("each campaign has exactly one address, and it round-trips", () => {
  const paths = DEFS.map((d) => dealPath(d));
  assert.equal(new Set(paths).size, DEFS.length);
  for (const d of DEFS) assert.equal(defForSlug(dealSlug(d), DEFS)?.id, d.id);
  assert.equal(dealPath(DEFS[0]), "/live-deals/christmas");
  assert.equal(slugOf("11.11 Singles' Day"), "11-11-singles-day");
  assert.ok(Object.values(DEAL_ALIASES).length > 0);
});

test("status follows the dates, both ends inclusive", () => {
  const w = { startDate: "2026-12-15", endDate: "2026-12-31" };
  assert.equal(windowStatus(w, "2026-12-14"), "upcoming");
  assert.equal(windowStatus(w, "2026-12-15"), "active");
  assert.equal(windowStatus(w, "2026-12-31"), "active");
  assert.equal(windowStatus(w, "2027-01-01"), "expired");
});

test("the run shown is the current one, else the next, else the latest", () => {
  const runs = [{ startDate: "2025-12-15", endDate: "2025-12-31" }, { startDate: "2026-12-15", endDate: "2026-12-31" }, { startDate: "2027-12-15", endDate: "2027-12-31" }];
  assert.equal(pickRun(runs, "2026-12-20")?.startDate, "2026-12-15");
  assert.equal(pickRun(runs, "2027-01-05")?.startDate, "2027-12-15");
  assert.equal(pickRun(runs, "2030-01-01")?.startDate, "2027-12-15");
  assert.equal(pickRun([], "2026-01-01"), undefined);
});

test("countdown counts to the start when upcoming, the end when live, and nothing when over", () => {
  const w = { startDate: "2026-12-15", endDate: "2026-12-31" };
  assert.deepEqual(countdownTarget(w, "2026-12-01"), { to: startOfDayIst("2026-12-15"), kind: "starts" });
  assert.deepEqual(countdownTarget(w, "2026-12-20"), { to: endOfDayIst("2026-12-31"), kind: "ends" });
  assert.equal(countdownTarget(w, "2027-01-01"), null);
  // India midnight: 15 Dec 00:00 IST is 14 Dec 18:30 UTC.
  assert.equal(new Date(startOfDayIst("2026-12-15")).toISOString(), "2026-12-14T18:30:00.000Z");
  assert.equal(new Date(endOfDayIst("2026-12-31")).toISOString(), "2026-12-31T18:29:59.000Z");
});

test("duration split", () => {
  assert.deepEqual(splitDuration(90061000), { d: 1, h: 1, m: 1, s: 1 });
  assert.deepEqual(splitDuration(-5), { d: 0, h: 0, m: 0, s: 0 });
});
