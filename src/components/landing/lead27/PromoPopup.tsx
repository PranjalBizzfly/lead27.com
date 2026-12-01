"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MEDIA, SIGNUP_URL } from "../Landing";

// Shown once per browser session. Closing it reveals the /lead27 landing page underneath.
const KEY = "l27-promo-dismissed";
const EASE = [0.22, 1, 0.36, 1] as const;

export function PromoPopup({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) return;
    const t = window.setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Scroll lock, Escape to close, focus trap.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(f);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="l7-pop-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.3 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="l7-pop-title"
            aria-describedby="l7-pop-desc"
            className="l7-pop"
            initial={{ opacity: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0.01 : 0.5, ease: EASE }}
          >
            <button ref={closeRef} type="button" className="l7-pop-close" onClick={close} aria-label="Close and view the Lead27 page">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>

            <div className="l7-pop-visual" aria-hidden="true">
              <div className="l7-pop-glow" />
              <div className="l7-pop-shot">
                <div className="l7-chrome"><i /><i /><i /><span>Lead27 · My Leads</span></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MEDIA.enrichment} alt="" width={1200} height={750} decoding="async" />
              </div>
              <div className="l7-pop-chip l7-pop-chip-a"><b>Google Maps</b> · LinkedIn · IndiaMART</div>
              <div className="l7-pop-chip l7-pop-chip-b"><span className="l7-dot" /> AI Lead Scoring</div>
            </div>

            <div className="l7-pop-body">
              <div className="l7-pop-brand">
                <span className="l7-mark">L</span>
                <span>Lead27</span>
                <em>Prospect Intelligence</em>
              </div>
              <h2 id="l7-pop-title" className="l7-pop-title">
                Find, enrich and reach <span className="lpx-grad-text">better leads</span> in one place.
              </h2>
              <p id="l7-pop-desc" className="l7-pop-desc">
                Discover businesses from Google Maps, LinkedIn and IndiaMART, check contact details, score every lead with AI and export
                when you are ready. Start on the Free plan.
              </p>
              <ul className="l7-pop-points">
                <li>3 free scrape queries</li>
                <li>Website enrichment</li>
                <li>CSV export</li>
              </ul>
              <div className="l7-pop-actions">
                <button type="button" className="l7-btn l7-btn-primary" onClick={() => { close(); onExplore(); }}>
                  Explore Lead27
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
                <a className="l7-btn l7-btn-ghost" href={SIGNUP_URL} onClick={() => { try { sessionStorage.setItem(KEY, "1"); } catch {} }}>
                  Start Free
                </a>
              </div>
              <p className="l7-pop-note">No credit card required · Close to view the full page</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
