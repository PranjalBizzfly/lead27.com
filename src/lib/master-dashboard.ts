"use client";

// Master Dashboard connector (Help button, Our Other Products, site content).
// Website only: md.js is loaded by one script tag in app/layout.tsx. These helpers read what it exposes.
import { useEffect, useState } from "react";
import { istYearOf } from "./footer-deals";

export type MdLink = { label: string; url?: string | null; new_tab?: boolean; children?: MdLink[]; primary?: boolean; plain?: boolean };
export type MdSocial = { network: string; label: string; url: string | null; icon: string };
export type MdContent = {
  header?: { topbar?: { text?: string; link?: MdLink }; nav?: MdLink[]; buttons?: MdLink[]; search_placeholder?: string; show_socials?: boolean; show_contact?: boolean };
  brand?: { name?: string; tagline?: string; description?: string; banner?: string; copyright?: string; disclaimer?: string; note?: string };
  contact?: { phone?: { code?: string; number?: string }; support_email?: string; sales_email?: string; address?: string; hours?: string };
  groups?: { title: string; links: MdLink[] }[];
  cards?: { title: string; subtitle?: string; badge?: string; eyebrow?: string; url?: string }[];
  payment_groups?: { title?: string; items: { label: string; image?: string }[] }[];
  badges?: string[];
  cta?: { heading?: string; text?: string; button?: { label?: string; url?: string } };
};
export type MdPage = { title?: string; mode?: "text" | "link" | "action"; html?: string; url?: string; updated?: string };

type MdApi = {
  setMode?: (m: "light" | "dark") => void;
  site?: () => { content?: MdContent; pages?: { slug: string; title: string }[] } | null;
  header?: () => MdContent["header"];
  socials?: () => MdSocial[];
  socialPlacement?: () => "brand" | "column" | "bottom";
  sitePage?: (slug: string) => Promise<MdPage | null>;
};

declare global {
  interface Window {
    __md?: MdApi;
    __mdMode?: "light" | "dark";
  }
}

/** Site content from Master Dashboard, over the built-in values. Re-renders on change; empty if MD is unreachable. */
export function useSiteContent(): MdContent {
  return useMdSite()?.content || {};
}

/** Legal/custom pages listed in Master Dashboard (slug + title). */
export function useMdPages(): { slug: string; title: string }[] {
  return useMdSite()?.pages || [];
}

function useMdSite() {
  const [site, setSite] = useState<ReturnType<NonNullable<MdApi["site"]>>>(null);
  useEffect(() => {
    const on = (e: Event) => setSite((e as CustomEvent).detail || null);
    window.addEventListener("md:site", on);
    const now = window.__md?.site?.();
    if (now) queueMicrotask(() => setSite(now)); // md.js may have loaded first
    return () => window.removeEventListener("md:site", on);
  }, []);
  return site;
}

/** Socials from Master Dashboard (already ordered), re-read whenever site content changes. */
export function useMdSocials(): MdSocial[] {
  const content = useMdSite();
  const [list, setList] = useState<MdSocial[]>([]);
  useEffect(() => {
    const s = window.__md?.socials?.() ?? [];
    queueMicrotask(() => setList(s));
  }, [content]);
  return list;
}

/** "{year}" in Master Dashboard text becomes the current year. */
export const withYear = (s: string) => s.replace(/\{year\}/g, String(istYearOf(Date.now())));
