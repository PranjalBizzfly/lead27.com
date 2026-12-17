import { after } from "next/server";
import { forward, str } from "@/lib/forward";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";
import { findCountry } from "@/lib/countries";
import { clean, validateAll } from "@/lib/validation";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return Response.json({ message: "Invalid request." }, { status: 400 });
  if (str(body.company_website, 200)) return Response.json({ message: "Thank you." }); // honeypot

  const errors = validateAll("contact", body);
  if (Object.keys(errors).length) return Response.json({ message: "Please fix the highlighted fields.", errors }, { status: 400 });

  const v = clean("contact", body);
  if (v.topic === "Other" && v.topicOther) v.topic = `Other: ${v.topicOther}`;
  const country = findCountry(v.country)!;
  const r = await forward("CONTACT_WEBHOOK_URL", {
    type: "contact",
    name: v.name,
    email: v.email,
    phone: `${country.dial}${v.phone}`,
    phoneCountry: country.iso2,
    organisation: v.organisation,
    topic: v.topic,
    message: v.message,
    receivedAt: new Date().toISOString(),
  });
  if (!r.ok) return Response.json({ message: r.message }, { status: r.status });
  // Respond first, then send to Salesforge in the background; a failure there never reaches the visitor.
  const tracking = (body.tracking ?? {}) as Context;
  after(() => sendLeadToSalesforge("contact", { ...v, phone: `${country.dial}${v.phone}` }, tracking));
  return Response.json({ message: "Thank you. Your message has been sent and the LEAD27 team will reply." });
}
