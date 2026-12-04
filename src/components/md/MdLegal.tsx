"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { MdPage } from "@/lib/master-dashboard";

/* Legal page text from Master Dashboard (Surfaces → lead27.com → Site content → pages).
   mode "text": its HTML (already sanitized by Master Dashboard) replaces the built-in body.
   mode "link": the page sends the visitor to that URL. Nothing set / unreachable: the built-in page, unchanged. */
export const LEGAL_SLUGS: Record<string, string> = {
  "/privacy-policy": "privacy",
  "/terms-of-use": "terms",
  "/imprint": "imprint",
  "/accessibility": "accessibility",
};

/** /legal?page=<slug>: the slug from the address, read in the browser (the page itself is static). */
export function MdLegalFromUrl() {
  const [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("page") ?? "";
    queueMicrotask(() => setSlug(/^[a-z0-9_-]{1,100}$/.test(s) ? s : ""));
  }, []);
  if (slug === null) return null;
  return slug ? <MdLegal slug={slug} /> : <p className="text-muted">This page is not available.</p>;
}

export function MdLegal({ slug, children }: { slug: string; children?: ReactNode }) {
  const [page, setPage] = useState<MdPage | null>(null);
  useEffect(() => {
    let live = true;
    const load = () => window.__md?.sitePage?.(slug).then((p) => live && setPage(p ?? null)).catch(() => {});
    load();
    window.addEventListener("md:site", load);
    return () => {
      live = false;
      window.removeEventListener("md:site", load);
    };
  }, [slug]);
  useEffect(() => {
    if (page?.mode === "link" && page.url) window.location.replace(page.url);
  }, [page]);
  if (page?.mode === "text" && page.html)
    return (
      <article className="prose-legal max-w-3xl">
        {page.updated && <p className="mb-6 text-sm text-muted">Last updated {page.updated}</p>}
        <div dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>
    );
  return <>{children ?? (page === null ? <p className="text-muted">This page is not available.</p> : null)}</>;
}
