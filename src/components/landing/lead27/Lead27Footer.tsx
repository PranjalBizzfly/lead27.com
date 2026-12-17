"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { FooterBar } from "../Landing";
import { usePub } from "@/lib/public-path";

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
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-of-use" },
    { label: "Cookie Policy", href: "/legal-centre/cookie-policy" },
    { label: "Fair Pricing", href: "/pricing/fair-price-guarantee" },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

export function Lead27Footer() {
  const router = useRouter();
  const pub = usePub();
  return (
    <footer className="l7f" aria-labelledby="l7f-title">
      <div className="l7f-glow" aria-hidden="true" />
      <div className="lpx-container l7f-in">
        <div className="l7f-top">
          <div className="l7f-brand">
            <p id="l7f-title" className="sr-only">Lead27 footer</p>
            <a className="l7f-mail" href="mailto:contact@lead27.com">contact@lead27.com</a>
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
                        <Link href={pub(l.href)}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
      <FooterBar go={(u) => (u.startsWith("/") ? router.push(pub(u)) : window.location.assign(u))} />
    </footer>
  );
}
