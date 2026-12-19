import { test } from "node:test";
import assert from "node:assert/strict";
import { istDateOf, istYearOf, isIsoDate, pickFooterDeals, type DealWindow } from "../src/lib/footer-deals.ts";

/* Windows copied from CAMPAIGN_DEFS (src/content/campaigns.ts) for the 2026-27 turn of the year. Lunar festivals with
   unverified dates are not listed by the footer, so they are not here either. */
const CAL: DealWindow[] = [
  { id: "black-friday-2026", name: "Black Friday", startDate: "2026-11-24", endDate: "2026-11-27" },
  { id: "christmas-special-2026", name: "Christmas Special", startDate: "2026-12-15", endDate: "2026-12-31" },
  { id: "year-end-celebration-2026", name: "Year-End Celebration", startDate: "2026-12-26", endDate: "2026-12-31" },
  { id: "boxing-day-2026", name: "Boxing Day", startDate: "2026-12-26", endDate: "2026-12-26" },
  { id: "new-year-special-2026", name: "New Year Special", startDate: "2026-12-29", endDate: "2027-01-03" },
  { id: "new-year-campaign-2027", name: "New Year Campaign", startDate: "2027-01-01", endDate: "2027-01-10" },
  { id: "republic-day-2027", name: "Republic Day", startDate: "2027-01-21", endDate: "2027-01-26" },
  { id: "valentines-special-2027", name: "Valentine's Special", startDate: "2027-02-07", endDate: "2027-02-14" },
  { id: "business-partnership-2027", name: "Business Partnership Campaign", startDate: "2027-02-15", endDate: "2027-02-28" },
];
const view = (today: string) => pickFooterDeals(CAL, today).map((d) => `${d.status === "live" ? "LIVE" : "UP"}:${d.name}`);

test("test matrix: before Christmas (24 Dec): Christmas is live, the next three are upcoming", () => {
  assert.deepEqual(view("2026-12-14"), ["UP:Christmas Special", "UP:Boxing Day", "UP:Year-End Celebration"]);
  assert.deepEqual(view("2026-12-24"), ["LIVE:Christmas Special", "UP:Boxing Day", "UP:Year-End Celebration", "UP:New Year Special"]);
});

test("test matrix: 26 to 30 Dec: live ones first (ending soonest first), then what comes next, expired ones gone", () => {
  assert.deepEqual(view("2026-12-26"), ["LIVE:Boxing Day", "LIVE:Christmas Special", "LIVE:Year-End Celebration", "UP:New Year Special", "UP:New Year Campaign"]);
  // Boxing Day (one day) has ended on the 27th and must not appear.
  assert.deepEqual(view("2026-12-27"), ["LIVE:Christmas Special", "LIVE:Year-End Celebration", "UP:New Year Special", "UP:New Year Campaign", "UP:Republic Day"]);
  assert.deepEqual(view("2026-12-30"), ["LIVE:Christmas Special", "LIVE:Year-End Celebration", "LIVE:New Year Special", "UP:New Year Campaign", "UP:Republic Day"]);
});

test("test matrix: 31 Dec is the last day of Christmas, Year-End and the start of the New Year run", () => {
  assert.deepEqual(view("2026-12-31"), ["LIVE:Christmas Special", "LIVE:Year-End Celebration", "LIVE:New Year Special", "UP:New Year Campaign", "UP:Republic Day"]);
});

test("test matrix: January 2027: Christmas and Year-End are gone, New Year takes over, the next occasions follow", () => {
  assert.deepEqual(view("2027-01-01"), ["LIVE:New Year Special", "LIVE:New Year Campaign", "UP:Republic Day", "UP:Valentine's Special", "UP:Business Partnership Campaign"]);
  assert.deepEqual(view("2027-01-02"), ["LIVE:New Year Special", "LIVE:New Year Campaign", "UP:Republic Day", "UP:Valentine's Special", "UP:Business Partnership Campaign"]);
  assert.deepEqual(view("2027-01-04"), ["LIVE:New Year Campaign", "UP:Republic Day", "UP:Valentine's Special", "UP:Business Partnership Campaign"]);
  for (const day of ["2027-01-01", "2027-01-15"]) assert.ok(!view(day).some((x) => /Christmas|Year-End|Boxing/.test(x)), day);
});

test("a deal is live on its first and last day and gone the day after (inclusive window)", () => {
  assert.equal(pickFooterDeals(CAL, "2026-12-15").find((d) => d.name === "Christmas Special")?.status, "live");
  assert.equal(pickFooterDeals(CAL, "2026-12-14").find((d) => d.name === "Christmas Special")?.status, "upcoming");
  assert.equal(pickFooterDeals(CAL, "2026-12-31").some((d) => d.name === "Christmas Special"), true);
  assert.equal(pickFooterDeals(CAL, "2027-01-01").some((d) => d.name === "Christmas Special"), false);
});

test("the list never grows past 5 and always shows at least 2 upcoming when there are that many", () => {
  for (let ms = Date.parse("2026-11-01T00:00:00Z"); ms < Date.parse("2027-03-01T00:00:00Z"); ms += 86400000) {
    const list = pickFooterDeals(CAL, istDateOf(ms));
    assert.ok(list.length <= 5, istDateOf(ms));
    assert.ok(list.filter((d) => d.status === "live").length <= 3);
    assert.ok(list.every((d) => d.endDate >= istDateOf(ms)), "expired deal listed on " + istDateOf(ms));
    const futureLeft = CAL.filter((d) => d.startDate > istDateOf(ms)).length;
    assert.ok(list.filter((d) => d.status === "upcoming").length >= Math.min(2, futureLeft), "too few upcoming on " + istDateOf(ms));
  }
});

test("empty and fallback states are safe", () => {
  assert.deepEqual(pickFooterDeals(CAL, ""), []); // date not known yet (prerender)
  assert.deepEqual(pickFooterDeals(CAL, "tomorrow"), []);
  assert.deepEqual(pickFooterDeals([], "2026-12-24"), []);
  assert.deepEqual(pickFooterDeals(CAL, "2030-01-01"), []); // everything in the list has expired
  const junk = [{ id: "a", name: "Bad", startDate: "2026-13-40", endDate: "2026-12-31" }, { id: "b", name: "Backwards", startDate: "2026-12-31", endDate: "2026-12-01" }, { id: "c", name: "Ok", startDate: "2026-12-01", endDate: "2026-12-31" }, { id: "c", name: "Dup", startDate: "2026-12-01", endDate: "2026-12-31" }];
  assert.deepEqual(pickFooterDeals(junk, "2026-12-10").map((d) => d.name), ["Ok"]);
});

test("input order does not matter and the input is not changed", () => {
  const shuffled = [...CAL].reverse();
  assert.deepEqual(pickFooterDeals(shuffled, "2026-12-28"), pickFooterDeals(CAL, "2026-12-28"));
  assert.equal(CAL[0].id, "black-friday-2026");
});

test("IST date and copyright year roll over at midnight India time, not UTC", () => {
  assert.equal(istDateOf(Date.parse("2026-12-31T18:29:59Z")), "2026-12-31"); // 23:59:59 IST
  assert.equal(istDateOf(Date.parse("2026-12-31T18:30:00Z")), "2027-01-01"); // 00:00:00 IST
  assert.equal(istYearOf(Date.parse("2026-12-31T18:29:59Z")), 2026);
  assert.equal(istYearOf(Date.parse("2026-12-31T18:30:00Z")), 2027);
  assert.equal(istYearOf(Date.parse("2028-06-15T00:00:00Z")), 2028);
  assert.equal(isIsoDate("2027-01-01"), true);
  assert.equal(isIsoDate("2027-1-1"), false);
});
