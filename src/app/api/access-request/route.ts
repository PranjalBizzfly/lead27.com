import { after } from "next/server";
import { str } from "@/lib/forward";
import { findCountry } from "@/lib/countries";
import { clean, validateAll } from "@/lib/validation";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";

/**
 * Salesforge copy of the "request access" form. The browser still posts the request to the product
 * backend itself; it also posts here so the lead reaches Salesforge with its page and UTM data.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return Response.json({ message: "Invalid request." }, { status: 400 });
  if (str(body.website, 200)) return Response.json({ message: "Thank you." }); // honeypot

  const errors = validateAll("access", body);
  if (Object.keys(errors).length) return Response.json({ message: "Please fix the highlighted fields.", errors }, { status: 400 });

  const v = clean("access", body);
  const country = findCountry(v.country)!;
  const tracking = (body.tracking ?? {}) as Context;
  after(() => sendLeadToSalesforge("access-request", { ...v, phone: `${country.dial}${v.phone}` }, tracking));
  return Response.json({ message: "Thank you." });
}
