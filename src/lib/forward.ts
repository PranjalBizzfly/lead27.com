/**
 * Forwards validated form submissions to a webhook configured by the site operator
 * (e.g. a CRM, email service or automation endpoint). Until a webhook is configured,
 * submissions are accepted and written to the server log (visible in the hosting logs).
 */
export async function forward(envVar: string, payload: Record<string, unknown>) {
  const url = process.env[envVar];
  if (!url) {
    console.log(`[form-submission] ${envVar} not set; logged only:`, JSON.stringify(payload));
    return { ok: true as const, status: 200 };
  }
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) return { ok: false as const, status: 502, message: "We could not deliver your message. Please try again later." };
    return { ok: true as const, status: 200 };
  } catch {
    return { ok: false as const, status: 502, message: "We could not deliver your message. Please try again later." };
  }
}

export const isEmail = (v: unknown): v is string => typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
