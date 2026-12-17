import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type FormEntry } from "../src/lib/salesforge/forms.ts";
import { _resetWarnings, deliverLead, sendLeadToSalesforge, type Settings } from "../src/lib/salesforge/sender.ts";

type Call = { url: string; headers: Record<string, string>; body: string };
const SECRET = "whsec_" + Buffer.from("default-secret-key-123456").toString("base64");
const ROUTE_SECRET = "whsec_" + Buffer.from("route-secret-key-abcdef").toString("base64");
const logs = { info: [] as string[], warn: [] as string[], error: [] as string[] };
const logger = { info: (m: string) => logs.info.push(m), warn: (m: string) => logs.warn.push(m), error: (m: string) => logs.error.push(m) };
beforeEach(() => {
  logs.info.length = logs.warn.length = logs.error.length = 0;
  _resetWarnings();
});

function mockFetch(statuses: Array<number | "throw">, resBody = "{}") {
  const calls: Call[] = [];
  const fn = async (url: string, init: { headers: Record<string, string>; body: string }) => {
    calls.push({ url, headers: init.headers, body: init.body });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    if (s === "throw") throw new Error("network");
    return { status: s, text: async () => resBody };
  };
  return { calls, fn };
}
const settings = (over: Partial<Settings> = {}): Settings => ({ default: { url: "https://sf.test/default", secret: SECRET }, routes: {}, ...over });
const fast = { delaysMs: [1, 1, 1], timeoutMs: 500, logger };

const SAMPLE: Record<string, Record<string, string>> = {
  contact: { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", message: "Hello there", topic: "General", organisation: "Acme", secret_hack: "x", extra: "no" },
  "book-demo": { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", message: "Demo please", company: "Acme", preferred_time: "2030-01-15 11:00 (Asia/Kolkata)" },
  "access-request": { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", message: "Hi", company: "Acme", password: "pw" },
};

test("every form builds the standard body and calls its listener once", async () => {
  for (const [id, entry] of Object.entries(SALESFORGE_FORMS)) {
    const m = mockFetch([201]);
    const r = await sendLeadToSalesforge(id, SAMPLE[id], { page: { url: "https://x/y", title: "T" }, utm: { source: "g", bogus: "z" } }, { ...fast, fetch: m.fn, settings: settings() });
    assert.equal(m.calls.length, 1);
    assert.ok(r.delivered);
    const b = JSON.parse(m.calls[0].body);
    assert.equal(b.name, "Asha Rao");
    assert.equal(b.phone, "+919800000000");
    assert.equal(b.form.id, id);
    assert.match(b.external_id, /^[0-9a-f-]{36}$/);
    assert.deepEqual(b.utm, { source: "g" });
    assert.equal(b.extra, undefined);
    assert.equal(b.password, undefined);
    for (const x of entry.extras ?? []) assert.ok(b[x], `${id} extra ${x}`);
  }
});

const forms: Record<string, FormEntry> = {
  fixed: { name: "F", fields: { name: "n", phone: "p" }, product: { fixed: "Campus Visit" } },
  field: { name: "F", fields: { name: "n", phone: "p" }, product: { field: "course", options: ["A"] } },
  routed: { name: "R", fields: { name: "n", phone: "p", email: "e" }, extras: ["email", "budget", "otp"], route: "VISITS" },
  nophone: { name: "N", fields: { name: "n", phone: "p" } },
};

test("product: fixed and field", async () => {
  const m = mockFetch([201]);
  await sendLeadToSalesforge("fixed", { n: "A B", p: "+1555" }, {}, { ...fast, fetch: m.fn, settings: settings(), forms });
  assert.equal(JSON.parse(m.calls[0].body).product, "Campus Visit");
  await sendLeadToSalesforge("field", { n: "A B", p: "+1555", course: "MBA" }, {}, { ...fast, fetch: m.fn, settings: settings(), forms });
  assert.equal(JSON.parse(m.calls[1].body).product, "MBA");
});

test("route goes to its own URL and secret; clashing extra renamed; secret-like extra dropped", async () => {
  const m = mockFetch([201]);
  const s = settings({ routes: { VISITS: { url: "https://sf.test/visits", secret: ROUTE_SECRET } } });
  const r = await sendLeadToSalesforge("routed", { n: "A B", p: "+1555", e: "x@y.z", email: "dup@y.z", budget: "5", otp: "123" }, {}, { ...fast, fetch: m.fn, settings: s, forms });
  assert.equal(r.listener, "VISITS");
  assert.equal(m.calls[0].url, "https://sf.test/visits");
  const b = JSON.parse(m.calls[0].body);
  assert.equal(b.email, "x@y.z");
  assert.equal(b.form_email, "dup@y.z");
  assert.equal(b.budget, "5");
  assert.equal(b.otp, undefined);
  const h = m.calls[0].headers;
  new Webhook(ROUTE_SECRET).verify(m.calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] });
  assert.throws(() => new Webhook(SECRET).verify(m.calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] }));
});

test("route without URL falls back once with a warning; no URL at all logs NOT delivered", async () => {
  const m = mockFetch([201]);
  const s = settings({ routes: { VISITS: {} } });
  const r = await sendLeadToSalesforge("routed", { n: "A B", p: "+1555" }, {}, { ...fast, fetch: m.fn, settings: s, forms });
  await sendLeadToSalesforge("routed", { n: "A B", p: "+1555" }, {}, { ...fast, fetch: m.fn, settings: s, forms });
  assert.equal(r.fallback, true);
  assert.equal(r.listener, "default");
  assert.equal(logs.warn.filter((w) => w.includes("route VISITS")).length, 1);
  const none = await sendLeadToSalesforge("fixed", { n: "A B", p: "+1555" }, {}, { ...fast, fetch: m.fn, settings: { default: {}, routes: {} }, forms });
  assert.equal(none.delivered, false);
  assert.equal(none.listener, null);
  assert.ok(logs.error.some((e) => e.startsWith("Salesforge lead NOT delivered ") && e.includes('"formId":"fixed"')));
});

test("signature headers verify; token sends bearer; webhook-id always present", async () => {
  const m = mockFetch([201]);
  await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: m.fn, settings: settings() });
  const h = m.calls[0].headers;
  assert.match(h["webhook-id"], /^lead_/);
  new Webhook(SECRET).verify(m.calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] });
  const t = mockFetch([201]);
  await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: t.fn, settings: { default: { url: "https://sf.test/d", token: "tok" }, routes: {} } });
  assert.equal(t.calls[0].headers.authorization, "Bearer tok");
  assert.match(t.calls[0].headers["webhook-id"], /^lead_/);
  assert.equal(t.calls[0].headers["webhook-signature"], undefined);
});

test("5xx is retried with the same webhook-id; 401 is not retried and is logged in full", async () => {
  const m = mockFetch([503, 503, 201]);
  const r = await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: m.fn, settings: settings() });
  assert.ok(r.delivered);
  assert.equal(m.calls.length, 3);
  assert.equal(new Set(m.calls.map((c) => c.headers["webhook-id"])).size, 1);

  const u = mockFetch([401]);
  const r2 = await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: u.fn, settings: settings() });
  assert.equal(u.calls.length, 1);
  assert.equal(r2.delivered, false);
  const line = logs.error.find((e) => e.startsWith("Salesforge lead NOT delivered "))!;
  const logged = JSON.parse(line.slice("Salesforge lead NOT delivered ".length));
  assert.equal(logged.formId, "contact");
  assert.equal(logged.body.name, "Asha Rao");
});

test("failure never throws; send was attempted; exhausted retries are logged; resend uses same webhook-id", async () => {
  const m = mockFetch(["throw"]);
  const r = await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: m.fn, settings: settings() });
  assert.equal(m.calls.length, 4);
  assert.equal(r.delivered, false);
  const logged = JSON.parse(logs.error.find((e) => e.startsWith("Salesforge lead NOT delivered "))!.slice(30));
  const ok = mockFetch([200]);
  const r2 = await deliverLead(logged.body, { ...fast, fetch: ok.fn, settings: settings() });
  assert.ok(r2.delivered);
  assert.equal(r2.webhookId, r.webhookId);
});

test("409 counts as delivered; 202 test mode logs", async () => {
  const m = mockFetch([409]);
  assert.ok((await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: m.fn, settings: settings() })).delivered);
  const t = mockFetch([202], '{"status":"test"}');
  assert.ok((await sendLeadToSalesforge("contact", SAMPLE.contact, {}, { ...fast, fetch: t.fn, settings: settings() })).delivered);
  assert.ok(logs.info.some((i) => i.includes("test mode")));
});

test("phone rules with default country code", async () => {
  for (const raw of ["098765 43210", "0091 98765 43210", "919876543210", "9876543210"]) {
    const m = mockFetch([201]);
    await sendLeadToSalesforge("fixed", { n: "A B", p: raw }, {}, { ...fast, fetch: m.fn, settings: settings({ countryCode: "+91" }), forms });
    assert.equal(JSON.parse(m.calls[0].body).phone, "+919876543210", raw);
  }
});

test("missing phone is omitted with a warning; unknown form sends nothing", async () => {
  const m = mockFetch([201]);
  await sendLeadToSalesforge("nophone", { n: "A B" }, {}, { ...fast, fetch: m.fn, settings: settings(), forms });
  assert.equal(JSON.parse(m.calls[0].body).phone, undefined);
  assert.ok(logs.warn.some((w) => w.includes("without a phone")));
  const r = await sendLeadToSalesforge("nope", {}, {}, { ...fast, fetch: m.fn, settings: settings(), forms });
  assert.equal(m.calls.length, 1);
  assert.equal(r.delivered, false);
});
