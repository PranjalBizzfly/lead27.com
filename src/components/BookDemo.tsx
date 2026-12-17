"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { FieldError, PhoneField, useValidatedForm } from "@/components/FormFields";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { salesforgeTracking } from "@/lib/salesforge/client";
import { DEMO, DEMO_EVENT, addDays, nextBookableDate, slotsFor, todayIn } from "@/lib/demo";
import "@/app/lead27/lead27.css";
import "./book-demo.css";

/* Book a Demo popup, opened from the header button, the chat and anywhere that calls openBookDemo().
   It collects a PREFERRED time (weekday slots on the visitor's own clock); the team confirms the final time by email. */

type State = { kind: "idle" | "sending" | "ok" | "error"; message?: string };
const EASE = [0.22, 1, 0.36, 1] as const;
const INITIAL = { name: "", email: "", phone: "", country: DEFAULT_COUNTRY, company: "", date: "", time: "", message: "" };

export function BookDemo() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [zone, setZone] = useState("");
  const [range, setRange] = useState({ min: "", max: "" });
  const form = useValidatedForm("demo", "bd", INITIAL);
  const { errors, field, values } = form;
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const on = () => { opener.current = document.activeElement as HTMLElement | null; setState({ kind: "idle" }); setOpen(true); };
    window.addEventListener(DEMO_EVENT, on);
    return () => window.removeEventListener(DEMO_EVENT, on);
  }, []);

  const close = () => { setOpen(false); opener.current?.focus?.(); };

  useEffect(() => {
    if (!open) return;
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const today = todayIn(z);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read from the browser clock each time the popup opens
    setZone(z); setRange({ min: today, max: addDays(today, DEMO.maxDaysAhead) });
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeBtn.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener("keydown", onKey); window.clearTimeout(f); };
  }, [open]);

  // Re-read the clock every minute while the popup is open, so slots that have passed drop out and nothing stale is offered.
  const [tick, setTick] = useState(0);
  useEffect(() => { if (!open) return; const t = window.setInterval(() => setTick((n) => n + 1), 60000); return () => window.clearInterval(t); }, [open]);
  const slots = useMemo(() => (values.date ? slotsFor(values.date) : []), [values.date, open, tick]); // eslint-disable-line react-hooks/exhaustive-deps
  const free = slots.filter((x) => x.available);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.check()) return;
    if (!slots.some((s) => s.time === values.time && s.available)) { form.setErrors({ ...errors, time: "Choose one of the listed times for this date." }); return; }
    const [y, m, d] = values.date.split("-").map(Number);
    const [hh, mm] = values.time.split(":").map(Number);
    setState({ kind: "sending" });
    const hp = (e.currentTarget.elements.namedItem("company_website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/book-demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, timezone: zone, startsAt: new Date(y, m - 1, d, hh, mm).toISOString(), company_website: hp, tracking: salesforgeTracking() }) });
      const json = (await res.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string> };
      if (res.ok) { setState({ kind: "ok", message: json.message }); return; }
      if (json.errors) form.setErrors(json.errors);
      setState({ kind: "error", message: json.message ?? "Something went wrong. Please try again." });
    } catch {
      setState({ kind: "error", message: "Network error. Please try again." });
    }
  }

  const pickedLabel = slots.find((s) => s.time === values.time)?.label;
  const niceDate = values.date ? new Date(values.date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "";

  return (
    <div className="ls-page l7" style={{ display: "contents" }}>
      <AnimatePresence>
        {open && (
          <motion.div className="bd-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0.01 : 0.25 }} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
            <motion.div ref={panel} role="dialog" aria-modal="true" aria-labelledby="bd-title" className="bd"
              initial={{ opacity: 0, y: reduced ? 0 : 26, scale: reduced ? 1 : 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduced ? 0 : 14 }} transition={{ duration: reduced ? 0.01 : 0.45, ease: EASE }}>
              <button ref={closeBtn} type="button" className="bd-close" onClick={close} aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>

              <aside className="bd-side">
                <i className="bd-orb bd-orb-a" aria-hidden="true" /><i className="bd-orb bd-orb-b" aria-hidden="true" />
                <span className="bd-chip"><i aria-hidden="true" />Live walkthrough</span>
                <h2 id="bd-title">Book a demo</h2>
                <p>See Lead27 with someone from the team. Pick a time that suits you and we will confirm it by email.</p>
                <ul>
                  <li><b>{DEMO.durationLabel}</b><span>One focused session</span></li>
                  <li><b>Weekdays</b><span>Monday to Friday, in your time zone</span></li>
                  <li><b>Confirmed by email</b><span>Your choice is a preference until we confirm</span></li>
                </ul>
              </aside>

              <div className="bd-main">
                {state.kind === "ok" ? (
                  <div className="bd-done" role="status">
                    <span className="bd-tick" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                    <h3>Request received</h3>
                    <p>{state.message}</p>
                    {niceDate && <p className="bd-done-when">{niceDate}, {pickedLabel}<small>{zone}</small></p>}
                    <button type="button" className="bd-btn" onClick={() => { close(); form.reset(); setState({ kind: "idle" }); }}>Done</button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate className="bd-form">
                    <div className="bd-grid">
                      <div><label htmlFor="bd-name">Full name *</label><input {...field("name")} maxLength={60} autoComplete="name" className="bd-input" /><FieldError id="bd-name" error={errors.name} /></div>
                      <div><label htmlFor="bd-email">Work email *</label><input {...field("email")} type="email" autoComplete="email" className="bd-input" /><FieldError id="bd-email" error={errors.email} /></div>
                      <div className="bd-span"><PhoneField form={form} idPrefix="bd" inputClass="bd-input" panelClass="bd-panel" /></div>
                      <div className="bd-span"><label htmlFor="bd-company">Company *</label><input {...field("company")} maxLength={120} autoComplete="organization" className="bd-input" /><FieldError id="bd-company" error={errors.company} /></div>
                      <div className="bd-span">
                        <label htmlFor="bd-date">Preferred date *</label>
                        <input {...field("date")} type="date" min={range.min} max={range.max} className="bd-input" />
                        <FieldError id="bd-date" error={errors.date} />
                      </div>
                      {values.date && !errors.date && (
                        <fieldset className="bd-span bd-times">
                          <legend>Preferred time * <small>{zone ? `Your time zone: ${zone}` : ""}</small></legend>
                          <div role="radiogroup" aria-label="Preferred time">
                            {free.map((s) => (
                              <button key={s.time} type="button" role="radio" aria-checked={values.time === s.time} disabled={!s.available} data-on={values.time === s.time} onClick={() => form.set("time", s.time)}>{s.label}</button>
                            ))}
                          </div>
                          {slots.length > 0 && free.length === 0 && (
                            <p className="bd-hint">No times are left today. <button type="button" className="bd-next" onClick={() => form.set("date", nextBookableDate(addDays(values.date, 1)))}>Show the next available day →</button></p>
                          )}
                          <FieldError id="bd-time" error={errors.time} />
                        </fieldset>
                      )}
                      <div className="bd-span"><label htmlFor="bd-message">Anything we should know? <small>(optional)</small></label><textarea {...field("message")} rows={3} maxLength={2000} className="bd-input" /><FieldError id="bd-message" error={errors.message} /></div>
                    </div>
                    <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="bd-hp" aria-hidden />
                    {state.kind === "error" && <p className="bd-error" role="alert">{state.message}</p>}
                    <button type="submit" className="bd-btn" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : "Request my demo"}</button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
