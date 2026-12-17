/**
 * Every LEAD27 form that sends leads to Salesforge, one entry per form.
 * Adding a form = add one entry here and call sendLeadToSalesforge(id, values, tracking) from its server route.
 *
 * Not sent:
 *  - newsletter (footer, /stay-informed, legacy home): email only, no phone field. Salesforge needs a phone,
 *    so these would only pile up as "needs review". Still handled by /api/newsletter + NEWSLETTER_WEBHOOK_URL.
 */
export type LeadKey = "name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes";

export type FormEntry = {
  name: string;
  /** our lead key -> their form field name */
  fields: Partial<Record<LeadKey, string>>;
  /** their field names passed through as extra keys */
  extras?: string[];
  product?: { fixed: string } | { field: string; options: string[] } | { fromPage: true };
  /** left out = default listener; otherwise SALESFORGE_INBOUND_URL_<ROUTE> etc. */
  route?: string;
};

export const SALESFORGE_FORMS: Record<string, FormEntry> = {
  // /contact page -> POST /api/contact
  contact: {
    name: "Contact",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["topic", "organisation"],
  },
  // Book a Demo popup -> POST /api/book-demo
  "book-demo": {
    name: "Book a demo",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company", "preferred_time"],
  },
  // Request-access form on the home page / landing -> POST /api/access-request
  "access-request": {
    name: "Request access",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company"],
  },
};
