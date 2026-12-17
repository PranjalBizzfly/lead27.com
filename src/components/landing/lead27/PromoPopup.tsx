"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { daysBetween, featuredOffer, useLiveOffers, useToday } from "@/content/offers";
import { upcomingCampaigns } from "@/content/campaigns";
import { themeOf } from "@/content/offer-themes";
import { openBookDemo } from "@/lib/demo";
import "@/app/lead27/lead27.css";
import "./offer-popup.css";

/* The welcome / offers popup. It shows the offer running today as a themed banner (Christmas, New Year, Republic Day...),
   or, when nothing is running, the next offer that is about to start. It follows the calendar by itself: when an offer
   ends the popup shows the next one. Only verified offers are listed; categories with none say "New offers coming soon". */

const EASE = [0.22, 1, 0.36, 1] as const;
const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

const Gift = () => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" /></svg>;

/* Ticks every second down to the end of the offer's last day (local time). Rendered only while the popup is open. */
export function Countdown({ end }: { end: string }) {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(end + "T23:59:59").getTime();
    const tick = () => setMs(Math.max(0, target - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [end]);
  const s = ms === null ? 0 : Math.floor(ms / 1000);
  const cells: [string, number][] = [["Days", Math.floor(s / 86400)], ["Hrs", Math.floor(s / 3600) % 24], ["Min", Math.floor(s / 60) % 60], ["Sec", s % 60]];
  return (
    <div className="op-clock" role="timer" aria-label="Time left on this offer" aria-live="off">
      {cells.map(([l, v]) => (
        <div key={l} className="op-clock-cell"><b suppressHydrationWarning>{ms === null ? "--" : String(v).padStart(2, "0")}</b><small>{l}</small></div>
      ))}
    </div>
  );
}

/* Where the card flies to when it closes (the floating Offers pill), measured from the real pill, and where a reopen starts from. */
type Fly = { x: number; y: number; s: number; vw: number; vh: number };

export function PromoPopup({ open, onClose, onExplore, onViewOffers, getPillRect, onExited }: { open: boolean; onClose: () => void; onExplore: () => void; onViewOffers: () => void; getPillRect?: () => DOMRect | null; onExited?: () => void }) {
  const [fly, setFly] = useState<Fly | null>(null);
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  useLiveOffers();
  const today = useToday();

  // Only what is going on right now: the running offer, or the calendar campaign that is on today (offer details still to come).
  const offer = featuredOffer(today);
  const campaign = offer ? undefined : upcomingCampaigns(today, 6).find((c) => c.live);
  const theme = themeOf(offer?.theme ?? campaign?.theme);
  const title = offer?.name ?? campaign?.name;
  const occasion = offer?.occasion ?? campaign?.occasion;
  const end = offer?.endDate ?? campaign?.endDate;
  const left = end ? daysBetween(today, end) + 1 : 0;
  const start = offer?.startDate ?? campaign?.startDate;
  const span = start && end ? daysBetween(start, end) + 1 : 0;
  const pct = span > 0 ? Math.min(100, Math.max(4, Math.round(((span - left + 1) / span) * 100))) : 0;

  // Every way of closing shrinks the card towards the floating Offers pill (plain fade for reduced motion or when the pill is unknown).
  const requestClose = useCallback(() => {
    const card = cardRef.current, pill = getPillRect?.();
    if (card && pill && !reduced) {
      const r = card.getBoundingClientRect();
      setFly({ x: pill.left + pill.width / 2 - (r.left + r.width / 2), y: pill.top + pill.height / 2 - (r.top + r.height / 2), s: Math.max(0.06, Math.min(pill.width / r.width, pill.height / r.height)), vw: window.innerWidth, vh: window.innerHeight });
    } else setFly(null);
    onClose();
  }, [getPillRect, reduced, onClose]);

  useEffect(() => {
    if (open) lastFocus.current = document.activeElement as HTMLElement | null;
    else lastFocus.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); requestClose(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; document.removeEventListener("keydown", onKey); window.clearTimeout(f); };
  }, [open, requestClose]);

  // Soft 3D tilt that follows the pointer (skipped for touch and reduced motion).
  const tilt = (e: RPointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--op-rx", (-y * 5).toFixed(2) + "deg");
    el.style.setProperty("--op-ry", (x * 6).toFixed(2) + "deg");
    el.style.setProperty("--op-mx", (x * 100 + 50).toFixed(0) + "%");
    el.style.setProperty("--op-my", (y * 100 + 50).toFixed(0) + "%");
  };
  const untilt = () => { const el = cardRef.current; if (el) ["--op-rx", "--op-ry"].forEach((k) => el.style.setProperty(k, "0deg")); };

  const style = { "--op-bg": theme.gradient, "--op-ac": theme.accent, "--op-lights": theme.lights ?? "none", "--op-lsize": theme.lightsSize ?? "auto" } as CSSProperties;

  return (
    <AnimatePresence custom={fly} onExitComplete={onExited}>
      {open && (
        <motion.div className="l7-pop-backdrop" custom={fly} initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 1, transition: { duration: reduced || !fly ? 0.3 : 0.62 } }} onMouseDown={(e) => { if (!cardRef.current?.contains(e.target as Node)) requestClose(); }}>
          <motion.i className="l7-pop-scrim" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0.01 : 0.35 }} />
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="op-title"
            className="op"
            onPointerMove={tilt}
            onPointerLeave={untilt}
            style={style}
            custom={fly}
            variants={{
              enter: (f: Fly | null) => (f && !reduced && f.vw === window.innerWidth && f.vh === window.innerHeight ? { opacity: 0.2, x: f.x, y: f.y, scale: f.s } : { opacity: 0, x: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : 0.95 }),
              show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: reduced ? 0.01 : 0.55, ease: EASE } },
              leave: (f: Fly | null) => (f && !reduced ? { opacity: [1, 1, 0], x: f.x, y: f.y, scale: f.s, transition: { duration: 0.6, ease: [0.55, 0, 0.25, 1], opacity: { duration: 0.6, times: [0, 0.75, 1] } } } : { opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98, transition: { duration: reduced ? 0.01 : 0.3, ease: EASE } }),
            }}
            initial="enter"
            animate="show"
            exit="leave"
          >
            <header className="op-head">
              {theme.stripe && <i className="op-stripe" style={{ background: theme.stripe }} aria-hidden="true" />}
              <i className="op-lights" aria-hidden="true" /><i className="op-orb op-orb-a" aria-hidden="true" /><i className="op-orb op-orb-b" aria-hidden="true" /><i className="op-sheen" aria-hidden="true" />
              <span className="op-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--k": i } as CSSProperties} />)}</span>
              <button ref={closeRef} type="button" className="op-close" onClick={requestClose} aria-label="Close offers">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <div className="op-head-row">
                <span className="op-gift" aria-hidden="true"><i /><b><Gift /></b></span>
                <div className="op-head-text">
                  <p className="op-chip"><i aria-hidden="true" />{title ? `Live now${occasion ? ` · ${occasion}` : ""}` : "Offers & Promotions"}</p>
                  <h2 id="op-title">{title ?? "Start free. Grow when you are ready."}</h2>
                  {offer?.benefit && <p className="op-benefit">{offer.benefit}</p>}
                  <p className="op-sub">
                    {offer ? `Open now until ${fmt(offer.endDate)}${offer.plan ? ` · ${offer.plan} plan` : ""}.` : campaign ? `On now until ${fmt(campaign.endDate)}. Offer details coming soon.` : "The Free plan needs no credit card. New offers will appear here as soon as they are announced."}
                  </p>
                </div>
                {end && (
                  <div className="op-timer">
                    <p className="op-timer-label">{left === 1 ? "Last day. Ends tonight" : "Offer ends in"}</p>
                    <Countdown end={end} />
                    {pct > 0 && (
                      <div className="op-progress" role="img" aria-label={`${pct}% of the offer period has passed`}>
                        <i style={{ width: pct + "%" }} />
                        <span>{plural(left, "day")} left</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </header>

            <div className="op-body">
              {offer ? (
                <>
                  <p className="op-desc">{offer.description}</p>
                  {offer.terms && <p className="op-terms"><b>Terms:</b> {offer.terms}</p>}
                </>
              ) : campaign ? (
                <p className="op-desc">The {campaign.name} offer is being finalised and will be announced here. Every other offer, upcoming and past, is on the offers page.</p>
              ) : (
                <ul className="op-free"><li>3 free scrape queries</li><li>Website enrichment</li><li>CSV export</li></ul>
              )}
            </div>

            <footer className="op-foot">
              <button type="button" className="op-view" onClick={onViewOffers}>View All Offers <span aria-hidden="true">→</span></button>
              <button type="button" className="op-demo" onClick={() => { requestClose(); window.setTimeout(openBookDemo, 250); }}>Book a Demo</button>
              <div className="op-foot-row">
                <button type="button" className="op-later" onClick={requestClose}>Maybe later</button>
                <button type="button" className="op-explore" onClick={() => { requestClose(); onExplore(); }}>Explore Lead27</button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
