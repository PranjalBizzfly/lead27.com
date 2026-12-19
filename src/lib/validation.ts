/**
 * Shared form validation, used by the browser forms and by the API routes.
 * Every rule trims the value first. Messages are sentence case, plain words.
 */
import { DEFAULT_COUNTRY, findCountry } from "./countries";
import { dateError, timeError } from "./demo";

export type Values = Record<string, unknown>;
export type Errors = Record<string, string>;
type Rule = (value: string, all: Values) => string | null;

const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export const TOPICS = ["General", "Product and demo", "Plans and pricing", "Partnership", "Press and media", "Support", "Other"] as const;

const NAME_RE = /^[\p{L}][\p{L}\p{M} '.\-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

export const rules = {
  name: (v) => {
    if (!v) return "Please enter your name.";
    if (!NAME_RE.test(v)) return "Use letters, spaces, apostrophes, dots or hyphens only.";
    if (v.length < 2) return "Name must be at least 2 characters.";
    if (v.length > 60) return "Name must be 60 characters or fewer.";
    return null;
  },
  email: (v) => {
    if (!v) return "Please enter your email address.";
    if (v.length > 254 || !EMAIL_RE.test(v)) return "Enter a valid email address, like name@company.com.";
    return null;
  },
  country: (v) => (findCountry(v) ? null : "Please choose a country code."),
  phone: (v, all) => {
    if (!v) return "Please enter your phone number.";
    if (!/^\d+$/.test(v)) return "Use digits only.";
    const c = findCountry(s(all.country) || DEFAULT_COUNTRY);
    if (!c) return "Please choose a country code.";
    // Indian mobile numbers start with 6, 7, 8 or 9 (0-5 are landline/service ranges and are never valid mobiles).
    if (c.iso2 === "IN" && !/^[6-9]/.test(v)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
    const range = c.minLen === c.maxLen ? `${c.minLen}` : `${c.minLen} to ${c.maxLen}`;
    if (v.length < c.minLen || v.length > c.maxLen) return `Enter a ${range} digit number for ${c.name}, without the country code.`;
    return null;
  },
  company: (v) => {
    if (v.length > 120) return "Company name must be 120 characters or fewer.";
    if (v && !/[\p{L}\p{N}]/u.test(v)) return "Enter a valid company name.";
    return null;
  },
  website: (v) => (v && (v.length > 200 || !URL_RE.test(v)) ? "Enter a valid website, like company.com." : null),
  topic: (v) => ((TOPICS as readonly string[]).includes(v) ? null : "Please choose a reason for contacting us."),
  // Shown only when the topic is "Other": the visitor says what the enquiry is about.
  topicOther: (v, all) => (s(all.topic) !== "Other" ? null : !v ? "Please tell us what this is about." : v.length > 80 ? "Keep this to 80 characters or fewer." : null),
  message: (v) => {
    if (!v) return "Please enter a message.";
    if (v.length < 10) return "Message must be at least 10 characters.";
    if (v.length > 4000) return "Message must be 4000 characters or fewer.";
    return null;
  },
  optionalMessage: (v) => (v.length > 2000 ? "Message must be 2000 characters or fewer." : v && v.length < 10 ? "Message must be at least 10 characters." : null),
  companyRequired: (v): string | null => (!v ? "Please enter your company name." : v.length > 120 ? "Company name must be 120 characters or fewer." : /[\p{L}\p{N}]/u.test(v) ? null : "Enter a valid company name."),
  date: (v) => dateError(v),
  time: (v) => timeError(v),
  consent: (v) => (v === "yes" ? null : "Please agree to the privacy terms to continue."),
} satisfies Record<string, Rule>;

/** Field name to rule, per form. Order matters: it is the focus order on submit. */
export const schemas = {
  contact: { name: rules.name, email: rules.email, phone: rules.phone, country: rules.country, organisation: rules.company, topic: rules.topic, topicOther: rules.topicOther, message: rules.message, consent: rules.consent },
  access: { name: rules.name, email: rules.email, phone: rules.phone, country: rules.country, company: rules.company, message: rules.optionalMessage },
  demo: { name: rules.name, email: rules.email, phone: rules.phone, country: rules.country, company: rules.companyRequired, date: rules.date, time: rules.time, message: rules.optionalMessage },
} satisfies Record<string, Record<string, Rule>>;

export type SchemaName = keyof typeof schemas;

export function validateField(schema: SchemaName, field: string, values: Values): string | null {
  const rule = (schemas[schema] as Record<string, Rule>)[field];
  return rule ? rule(s(values[field]), values) : null;
}

export function validateAll(schema: SchemaName, values: Values): Errors {
  const errors: Errors = {};
  for (const field of Object.keys(schemas[schema])) {
    const e = validateField(schema, field, values);
    if (e) errors[field] = e;
  }
  return errors;
}

/** Trimmed copy of the schema fields only. */
export function clean(schema: SchemaName, values: Values): Record<string, string> {
  return Object.fromEntries(Object.keys(schemas[schema]).map((k) => [k, s(values[k])]));
}
