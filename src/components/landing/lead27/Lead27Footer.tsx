"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { LOGIN_URL, SIGNUP_URL } from "../Landing";

/* Footer used only on /lead27. Every link points at a section on this page or an existing route.
   Social icons are intentionally absent: the site has no confirmed Lead27 social profile URLs yet. */

type L = { label: string; href: string };
const COLS: { title: string; links: L[] }[] = [
  { title: "Product", links: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ] },
  { title: "Company", links: [
    { label: "About Lead27", href: "#about" },
    { label: "Contact", href: "/product/contact" },
    { label: "Recognition", href: "/recognition" },
  ] },
  { title: "Resources", links: [
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "#faq" },
    { label: "Support", href: "/support-and-contact" },
  ] },
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "/legal-centre/privacy-policy" },
    { label: "Terms & Conditions", href: "/legal-centre/terms-and-conditions" },
    { label: "Cookie Policy", href: "/legal-centre/cookie-policy" },
    { label: "Fair Price Guarantee", href: "/pricing/fair-price-guarantee" },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

const yearNow = 2026;

export function Lead27Footer() {
  return (
    <footer className="l7f" aria-labelledby="l7f-title">
      <div className="l7f-glow" aria-hidden="true" />
      <div className="lpx-container l7f-in">
        <div className="l7f-top">
          <div className="l7f-brand">
            <a href="#top" className="l7f-logo" onClick={(e) => toSection(e, "#top")} aria-label="Lead27, back to top">
              <span className="l7f-mark">L</span>
              <span>Lead27</span>
            </a>
            <p id="l7f-title" className="l7f-tagline">Lead generation &amp; prospect intelligence.</p>
            <p className="l7f-desc">
              Discover businesses from Google Maps, LinkedIn and IndiaMART, enrich and score them with AI, and manage every lead
              from one shared workspace.
            </p>
            <div className="l7f-actions">
              <a className="l7-btn l7-btn-primary" href={SIGNUP_URL}>Get Started Free</a>
              <a className="l7-btn l7-btn-ghost" href={LOGIN_URL}>Sign In</a>
            </div>
          </div>

          <nav className="l7f-cols" aria-label="Lead27 footer">
            {COLS.map((c) => (
              <div key={c.title} className="l7f-col">
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("#") ? (
                        <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a>
                      ) : (
                        <Link href={l.href}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="l7f-bar">
          <p>© {yearNow} Lead27. All rights reserved.</p>
          <div className="l7f-bar-links">
            <Link href="/">Main Website</Link>
            <Link href="/site-map">All Pages</Link>
            <a href="#top" onClick={(e) => toSection(e, "#top")}>Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
