"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { OFFER_EVENT } from "@/lib/offer";
import { publicPath } from "@/content/urls";
import { PromoPopup } from "./PromoPopup";

/* The one offer popup for the whole site. It opens ~1.2 s after a full page load or refresh (this component lives in the
   root layout, so internal navigation never re-triggers it). After it is closed a gradient "Offers" pill stays at the
   bottom-left and goes to the Offers section of the pricing page (/pricing#pricing-offers). */
export function SiteOffer() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(false);
  const [landed, setLanded] = useState(false); // the card has finished flying into the pill
  const pillRef = useRef<HTMLButtonElement>(null);
  const getPillRect = useCallback(() => pillRef.current?.getBoundingClientRect() ?? null, []);

  useEffect(() => {
    // Wait for the brand intro (html[data-intro]) so the two never overlap.
    let t = 0;
    const tryOpen = () => {
      if (document.documentElement.hasAttribute("data-intro")) { t = window.setTimeout(tryOpen, 400); return; }
      setOpen(true);
    };
    t = window.setTimeout(tryOpen, 1200);
    const reopen = () => setOpen(true);
    window.addEventListener(OFFER_EVENT, reopen);
    return () => { window.clearTimeout(t); window.removeEventListener(OFFER_EVENT, reopen); };
  }, []);

  // Keep the Offers pill clear of the footer's bottom bar (copyright, payments, legal links): lift it by however much the bar has scrolled into view.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = document.querySelector(".fx-bar");
      const lift = bar ? Math.max(0, window.innerHeight - bar.getBoundingClientRect().top) : 0;
      root.style.setProperty("--l7-lift", lift + "px");
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const t = window.setTimeout(update, 800);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); window.clearTimeout(t); if (raf) cancelAnimationFrame(raf); root.style.removeProperty("--l7-lift"); };
  }, [path]);

  const close = () => { setOpen(false); setClosed(true); setLanded(false); };
  const reopen = () => { setClosed(false); setLanded(false); setOpen(true); };
  const viewOffers = () => { close(); router.push(publicPath("/live-deals")); };
  const explore = () => {
    if (path === "/lead27") document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth", block: "start" });
    else router.push("/lead27");
  };

  return (
    <div className="ls-page l7" style={{ display: "contents" }}>
      <PromoPopup open={open} onClose={close} onExplore={explore} onViewOffers={viewOffers} getPillRect={getPillRect} onExited={() => setLanded(true)} />
      {(open || closed) && (
        <button ref={pillRef} type="button" className="l7-deals" data-state={closed && !open && landed ? "shown" : "hidden"} tabIndex={closed && !open && landed ? 0 : -1} aria-hidden={!(closed && !open && landed)} onClick={reopen} aria-label="Open offers">
          <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" /></svg>
          <span className="l7-deals-txt">Offers</span>
        </button>
      )}
    </div>
  );
}
