"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FieldError, PhoneField, useValidatedForm } from "@/components/FormFields";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { TOPICS } from "@/lib/validation";
import { salesforgeTracking } from "@/lib/salesforge/client";

type State = { kind: "idle" | "sending" | "ok" | "error"; message?: string; errors?: Record<string, string> };

const CONTACT_INITIAL = { name: "", email: "", phone: "", country: DEFAULT_COUNTRY, organisation: "", topic: "General", topicOther: "", message: "", consent: "" };

async function submit(url: string, data: Record<string, unknown>): Promise<State> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = (await res.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string> };
    if (res.ok) return { kind: "ok", message: json.message };
    if (json.errors) return { kind: "error", errors: json.errors, message: json.message ?? "Please fix the highlighted fields." };
    return { kind: "error", message: json.message ?? "Something went wrong. Please try again." };
  } catch {
    return { kind: "error", message: "Network error. Please try again." };
  }
}

const input = "w-full font-[inherit] text-sm rounded-lg border border-line bg-surface-2 px-4 py-3 text-ink placeholder:text-muted transition focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending" });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const r = await submit("/api/newsletter", fd);
    setState(r);
    if (r.kind === "ok") (e.target as HTMLFormElement).reset();
  }
  return (
    <form onSubmit={onSubmit} className="space-y-2" noValidate={false}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={dark ? "nl-email-f" : "nl-email"} className="sr-only">Email address</label>
        <input id={dark ? "nl-email-f" : "nl-email"} name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={state.kind === "sending"} className={`shrink-0 rounded-lg px-5 py-3 font-display font-semibold transition disabled:opacity-60 ${dark ? "bg-accent text-white hover:bg-accent-hover" : "bg-accent text-white hover:bg-accent-hover"}`}>
          {state.kind === "sending" ? "Sending..." : "Subscribe"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`text-sm ${state.kind === "error" ? "text-signal" : dark ? "text-paper/70" : "text-muted"}`}>
        {state.message ?? (dark ? "" : "We only send official announcements. Unsubscribe anytime.")}
      </p>
    </form>
  );
}

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const form = useValidatedForm("contact", "c", CONTACT_INITIAL);
  const { errors, field } = form;
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.check()) {
      setState({ kind: "idle" });
      return;
    }
    setState({ kind: "sending" });
    const hp = (e.currentTarget.elements.namedItem("company_website") as HTMLInputElement | null)?.value ?? "";
    const r = await submit("/api/contact", { ...form.values, company_website: hp, tracking: salesforgeTracking() });
    if (r.errors) form.setErrors(r.errors);
    setState(r);
    if (r.kind === "ok") form.reset();
  }
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className="mb-1 block text-sm font-medium">Full Name *</label>
        <input {...field("name")} maxLength={60} autoComplete="name" className={input} />
        <FieldError id="c-name" error={errors.name} />
      </div>
      <div>
        <label htmlFor="c-email" className="mb-1 block text-sm font-medium">Email Address *</label>
        <input {...field("email")} type="email" autoComplete="email" className={input} />
        <FieldError id="c-email" error={errors.email} />
      </div>
      <div className="sm:col-span-2">
        <PhoneField form={form} idPrefix="c" inputClass={input} panelClass="border-line bg-surface text-ink" />
      </div>
      <div>
        <label htmlFor="c-organisation" className="mb-1 block text-sm font-medium">Organisation</label>
        <input {...field("organisation")} maxLength={120} autoComplete="organization" className={input} />
        <FieldError id="c-organisation" error={errors.organisation} />
      </div>
      <div>
        <label htmlFor="c-topic" className="mb-1 block text-sm font-medium">Reason for contacting us *</label>
        <select {...field("topic")} className={input}>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <FieldError id="c-topic" error={errors.topic} />
      </div>
      {form.values.topic === "Other" && (
        <div className="sm:col-span-2">
          <label htmlFor="c-topicOther" className="mb-1 block text-sm font-medium">Your reason *</label>
          <input {...field("topicOther")} maxLength={80} placeholder="Write your own reason for contacting us" className={input} />
          <FieldError id="c-topicOther" error={errors.topicOther} />
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="mb-1 block text-sm font-medium">Message *</label>
        <textarea {...field("message")} maxLength={4000} rows={6} className={input} />
        <FieldError id="c-message" error={errors.message} />
      </div>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            id="c-consent"
            name="consent"
            checked={form.values.consent === "yes"}
            onChange={(e) => form.set("consent", e.target.checked ? "yes" : "")}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "c-consent-error" : undefined}
            className="mt-1 h-4 w-4 accent-[var(--color-brass)]"
          />
          <span>I agree that my data is processed to answer my enquiry, as described in the <Link href="/company/privacy-policy" className="underline">privacy policy</Link>.</span>
        </label>
        <FieldError id="c-consent" error={errors.consent} />
      </div>
      <div className="sm:col-span-2">
        <button disabled={state.kind === "sending"} className="rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-hover disabled:opacity-60">
          {state.kind === "sending" ? "Sending..." : "Send Message"}
        </button>
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${state.kind === "error" ? "text-signal" : "text-muted"}`}>{state.message}</p>
      </div>
    </form>
  );
}
