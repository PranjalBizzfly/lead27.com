/**
 * Test-lead command (no retries).
 *   npm run salesforge:test -- --form contact
 *   npm run salesforge:test -- --all
 *   npm run salesforge:test -- --resend lead.json   (a "NOT delivered" log line, or just its JSON object)
 * Exit code 0 when every lead sent was delivered, else 1.
 */
import { readFileSync } from "node:fs";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms.ts";
import { deliverLead, getSalesforgeSettings, sendLeadToSalesforge, type LeadBody } from "../src/lib/salesforge/sender.ts";

const args = process.argv.slice(2);
const opt = (n: string) => args[args.indexOf(n) + 1];
const settings = getSalesforgeSettings();
const digits = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");

async function sendTest(id: string) {
  const entry = SALESFORGE_FORMS[id];
  const v: Record<string, string> = {};
  const f = entry.fields;
  const put = (k: keyof typeof f, val: string) => f[k] && (v[f[k] as string] = val);
  put("name", `Test Lead (${id})`);
  put("phone", `${settings.countryCode ?? ""}${digits(10)}`); // new number each run, so no 409
  put("email", "test.lead@example.com");
  put("notes", "Test from lead27.com");
  if (entry.product && "field" in entry.product) v[entry.product.field] = entry.product.options[0];
  for (const x of entry.extras ?? []) v[x] = "sample";
  const r = await sendLeadToSalesforge(id, v, { page: { url: "https://lead27.com/test", title: "Test" } }, { retries: 0 });
  console.log(`${id} · ${r.listener ?? "none"} · ${r.status ?? "no response"} · ${r.body}`);
  return r.delivered;
}

let ok = true;
if (args.includes("--resend")) {
  const raw = readFileSync(opt("--resend"), "utf8").trim();
  const json = raw.slice(raw.indexOf("{"));
  const parsed = JSON.parse(json) as { body?: LeadBody } & Partial<LeadBody>;
  const body = (parsed.body ?? parsed) as LeadBody;
  const r = await deliverLead(body, { retries: 0 });
  console.log(`${r.formId} · ${r.listener ?? "none"} · ${r.status ?? "no response"} · ${r.body}`);
  ok = r.delivered;
} else if (args.includes("--all")) {
  for (const id of Object.keys(SALESFORGE_FORMS)) ok = (await sendTest(id)) && ok;
} else if (args.includes("--form") && SALESFORGE_FORMS[opt("--form")]) {
  ok = await sendTest(opt("--form"));
} else {
  console.error(`Usage: --form <${Object.keys(SALESFORGE_FORMS).join("|")}> | --all | --resend <file>`);
  ok = false;
}
process.exit(ok ? 0 : 1);
