import { forward, isEmail, str } from "@/lib/forward";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ message: "Invalid request." }, { status: 400 });
  if (str(body.company_website, 200)) return Response.json({ message: "Thank you." }); // honeypot
  if (!isEmail(body.email)) return Response.json({ message: "Please enter a valid email address." }, { status: 422 });

  const r = await forward("NEWSLETTER_WEBHOOK_URL", { type: "newsletter", email: body.email, subscribedAt: new Date().toISOString() });
  if (!r.ok) return Response.json({ message: r.message }, { status: r.status });
  return Response.json({ message: "Thank you for subscribing. You will receive official LEAD27 announcements." });
}
