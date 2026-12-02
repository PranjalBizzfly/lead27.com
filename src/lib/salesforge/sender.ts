/**
 * Sends a lead to a Salesforge inbound webhook (Standard Webhooks signing, Bearer, or secret link).
 *
 * Limits you should know about:
 *  - Retries (1 s, 5 s, 30 s) are held in memory: lost on restart/deploy. On serverless the whole retry
 *    window (~36 s + timeouts) can exceed the function time limit; lower `retries` or use a queue there.
 *  - The "NOT delivered" log line contains the visitor's personal data. Keep log access restricted.
 *    Bodies of delivered leads are never logged. Secrets are never logged.
 */
import { randomUUID } from "node:crypto";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type FormEntry } from "./forms.ts";

export type Listener = { url?: string; secret?: string; token?: string };
export type Settings = { default: Listener; routes: Record<string, Listener>; countryCode?: string; disabledForms?: string[] };
export type Context = { page?: { url?: string; title?: string }; utm?: Record<string, unknown> };
type Logger = { info: (m: string) => void; warn: (m: string) => void; error: (m: string) => void };
type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body: string; signal?: AbortSignal }) => Promise<{ status: number; text: () => Promise<string> }>;

export type SendOptions = {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: FetchLike;
  settings?: Settings | (() => Settings);
  env?: Record<string, string | undefined>;
  logger?: Logger;
  forms?: Record<string, FormEntry>;
};

export type SendResult = { delivered: boolean; status: number | null; body: string; webhookId: string | null; formId: string; listener: string | null; fallback: boolean };
export type LeadBody = Record<string, unknown> & { external_id: string; form: { id: string; name: string } };

const LEAD_KEYS = new Set(["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id", "form", "page", "utm"]);
const SECRET_NAME = /pass|card|cvv|otp|token|secret|pin\b|file/i;
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];
const warned = new Set<string>();
export const _resetWarnings = () => warned.clear();

const defaultLogger: Logger = { info: (m) => console.log(m), warn: (m) => console.warn(m), error: (m) => console.error(m) };

/** The one settings reader. Env vars only: this site has no admin area or settings store. */
export function getSalesforgeSettings(env: Record<string, string | undefined> = process.env, forms = SALESFORGE_FORMS): Settings {
  const read = (suffix: string): Listener => ({
    url: env[`SALESFORGE_INBOUND_URL${suffix}`]?.trim() || undefined,
    secret: env[`SALESFORGE_INBOUND_SECRET${suffix}`]?.trim() || undefined,
    token: env[`SALESFORGE_INBOUND_TOKEN${suffix}`]?.trim() || undefined,
  });
  const routes: Record<string, Listener> = {};
  for (const f of Object.values(forms)) if (f.route) routes[f.route] = read(`_${f.route}`);
  return { default: read(""), routes, countryCode: env.SALESFORGE_DEFAULT_COUNTRY_CODE?.trim() || undefined };
}

export function normalizePhone(raw: string, countryCode?: string): string {
  let p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return `+${p.slice(2)}`;
  if (countryCode) {
    const code = countryCode.replace(/\D/g, "");
    p = p.replace(/^0/, "");
    if (p.startsWith(code) && p.length - code.length >= 8) return `+${p}`;
    return `+${code}${p}`;
  }
  return p;
}

const text = (v: unknown, max: number) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, max) : "");

export function buildLeadBody(formId: string, submitted: Record<string, unknown>, context: Context, countryCode: string | undefined, forms: Record<string, FormEntry>, logger: Logger = defaultLogger): LeadBody | null {
  const entry = forms[formId];
  if (!entry) {
    logger.error(`Salesforge: unknown form id "${formId}"; nothing sent`);
    return null;
  }
  const body: Record<string, unknown> = {};
  const set = (k: string, v: string) => v && (body[k] = v);
  const f = entry.fields;
  const get = (k: keyof FormEntry["fields"]) => (f[k] ? submitted[f[k] as string] : undefined);

  if (f.name) set("name", text(get("name"), 200));
  else {
    set("first_name", text(get("first_name"), 200));
    set("last_name", text(get("last_name"), 200));
  }
  const phone = normalizePhone(text(get("phone"), 40), countryCode);
  if (phone) body.phone = phone;
  else logger.warn(`Salesforge: form "${formId}" submitted without a phone; it will land in needs review`);
  for (const k of ["email", "city", "state", "pincode", "language"] as const) set(k, text(get(k), 200));
  set("notes", text(get("notes"), 4000));

  const p = entry.product;
  if (p) {
    if ("fixed" in p) set("product", p.fixed);
    else if ("field" in p) set("product", text(submitted[p.field], 200));
    else set("product", text(context.page?.title, 200));
  }

  body.external_id = randomUUID();
  body.form = { id: formId, name: entry.name };
  const url = text(context.page?.url, 2000);
  const title = text(context.page?.title, 200);
  if (url || title) body.page = { ...(url && { url }), ...(title && { title }) };
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = text(context.utm?.[k], 200);
    if (v) utm[k] = v;
  }
  if (Object.keys(utm).length) body.utm = utm;

  for (const key of entry.extras ?? []) {
    if (SECRET_NAME.test(key)) continue;
    const v = text(submitted[key], 200);
    if (!v) continue;
    body[LEAD_KEYS.has(key) ? `form_${key}` : key] = v;
  }
  return body as LeadBody;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function chooseListener(entry: FormEntry, s: Settings, formId: string, logger: Logger) {
  const route = entry.route;
  const r = route ? s.routes[route] : undefined;
  if (route && r?.url) return { listener: r, name: route, fallback: false };
  if (s.default.url) {
    if (route) {
      const k = `fallback:${route}`;
      if (!warned.has(k)) {
        warned.add(k);
        logger.warn(`Salesforge: route ${route} has no URL; form "${formId}" uses the default listener`);
      }
    }
    return { listener: s.default, name: "default", fallback: !!route };
  }
  if (!warned.has("no-listener")) {
    warned.add("no-listener");
    logger.warn("Salesforge: no inbound URL configured; leads are logged as NOT delivered");
  }
  return { listener: null, name: null as string | null, fallback: false };
}

/** Posts an already built body. Used by sendLeadToSalesforge and by --resend. Never throws. */
export async function deliverLead(body: LeadBody, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? defaultLogger;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const formId = body.form?.id;
  const result: SendResult = { delivered: false, status: null, body: "", webhookId: null, formId, listener: null, fallback: false };
  const notDelivered = () =>
    logger.error(`Salesforge lead NOT delivered ${JSON.stringify({ formId, listener: result.listener, status: result.status, webhookId: result.webhookId, body })}`);
  try {
    const entry = forms[formId];
    if (!entry) {
      logger.error(`Salesforge: unknown form id "${formId}"; nothing sent`);
      return result;
    }
    const settings = typeof options.settings === "function" ? options.settings() : (options.settings ?? getSalesforgeSettings(options.env ?? process.env, forms));
    if (settings.disabledForms?.includes(formId)) return result;
    const { listener, name, fallback } = chooseListener(entry, settings, formId, logger);
    result.listener = name;
    result.fallback = fallback;
    const webhookId = `lead_${body.external_id}`;
    result.webhookId = webhookId;
    if (!listener?.url) {
      notDelivered();
      return result;
    }
    const payload = JSON.stringify(body);
    const doFetch = options.fetch ?? (fetch as unknown as FetchLike);
    const retries = options.retries ?? 3;
    const delays = options.delaysMs ?? [1000, 5000, 30000];
    const timeoutMs = options.timeoutMs ?? 10000;

    for (let attempt = 0; attempt <= retries; attempt++) {
      if (attempt > 0) await sleep(delays[Math.min(attempt - 1, delays.length - 1)]);
      const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
      if (listener.secret) {
        const ts = new Date();
        headers["webhook-timestamp"] = String(Math.floor(ts.getTime() / 1000));
        headers["webhook-signature"] = new Webhook(listener.secret).sign(webhookId, ts, payload);
      } else if (listener.token) headers.authorization = `Bearer ${listener.token}`;

      let status: number | null = null;
      let resBody = "";
      try {
        const res = await doFetch(listener.url, { method: "POST", headers, body: payload, signal: AbortSignal.timeout(timeoutMs) });
        status = res.status;
        resBody = (await res.text().catch(() => "")).slice(0, 500);
      } catch {
        status = null; // network error or timeout
      }
      result.status = status;
      result.body = resBody;
      if (status !== null && status >= 200 && status < 300) {
        result.delivered = true;
        if (status === 202) {
          if (/"status"\s*:\s*"test"/.test(resBody)) logger.info(`Salesforge: lead for form "${formId}" received in test mode`);
          else if (/needs_review/.test(resBody)) logger.warn(`Salesforge: lead for form "${formId}" needs review (name or phone missing)`);
        }
        return result;
      }
      if (status === 409) {
        result.delivered = true;
        return result;
      }
      const retryable = status === null || status === 408 || status === 429 || status >= 500;
      if (!retryable) break;
    }
    notDelivered();
    return result;
  } catch (e) {
    logger.error(`Salesforge: unexpected error ${(e as Error).message}`);
    return result;
  }
}

export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: Context = {}, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? defaultLogger;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const empty: SendResult = { delivered: false, status: null, body: "", webhookId: null, formId, listener: null, fallback: false };
  try {
    const settings = typeof options.settings === "function" ? options.settings() : (options.settings ?? getSalesforgeSettings(options.env ?? process.env, forms));
    const body = buildLeadBody(formId, submitted, context, settings.countryCode, forms, logger);
    if (!body) return empty;
    return await deliverLead(body, { ...options, settings });
  } catch (e) {
    logger.error(`Salesforge: unexpected error ${(e as Error).message}`);
    return empty;
  }
}
