import { after } from "next/server";
import { forward, str } from "@/lib/forward";
import { sendLeadToSalesforge, type Context } from "@/lib/salesforge/sender";
import { findCountry } from "@/lib/countries";
import { clean, validateAll } from "@/lib/validation";
import { DEMO, validateWhen } from "@/lib/demo";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return Response.json({ message: "Invalid request." }, { status: 400 });
  if (str(body.company_website, 200)) return Response.json({ message: "Thank you." }); // honeypot

  const errors: Record<string, string> = validateAll("demo", body);
  const timezone = str(body.timezone, 64), startsAt = str(body.startsAt, 40);
  if (!errors.date && !errors.time) {
    const when = validateWhen({ date: str(body.date, 10), time: str(body.time, 5), timezone, startsAt });
    if (when) errors.time = when;
  }
  if (Object.keys(errors).length) return Response.json({ message: "Please fix the highlighted fields.", errors }, { status: 400 });

  const v = clean("demo", body);
  const country = findCountry(v.country)!;
  const preferred = `${v.date} ${v.time} (${timezone}), ${DEMO.durationLabel}`;
  const phone = `${country.dial}${v.phone}`;
  const r = await forward("DEMO_WEBHOOK_URL", {
    type: "book-demo", name: v.name, email: v.email, phone, phoneCountry: country.iso2, company: v.company,
    preferredDate: v.date, preferredTime: v.time, timezone, startsAt, message: v.message, receivedAt: new Date().toISOString(),
  });
  if (!r.ok) return Response.json({ message: r.message }, { status: r.status });
  const tracking = (body.tracking ?? {}) as Context;
  after(() => sendLeadToSalesforge("book-demo", { ...v, phone, preferred_time: preferred, message: [v.message, `Preferred demo time: ${preferred}`].filter(Boolean).join("\n") }, tracking));
  return Response.json({ message: "Thank you. Your demo request has been received. The Lead27 team will confirm the time by email." });
}
