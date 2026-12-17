"use client";

import { useEffect, useState } from "react";
import "@/app/lead27/lead27.css"; // .l7-sticky styles

/* Floating "Start finding leads" pill, shared by the home page and /lead27. Appears after the first screen of scrolling,
   hides near the end of the page (where the footer CTA takes over), and its button scrolls to the Pricing section. */
const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="l7-sticky" data-show={show} aria-hidden={!show}>
      <span className="l7-sticky-text"><span className="l7-dot" /> Start finding leads on the Free plan</span>
      <div className="l7-sticky-actions">
        <button type="button" className="l7-btn l7-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId("pricing")}>Pricing</button>
      </div>
    </div>
  );
}
