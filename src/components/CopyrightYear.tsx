"use client";

import { useSyncExternalStore } from "react";
import { istYearOf } from "@/lib/footer-deals";

/* The year in "© {year} Lead27". The browser shows the current year in India; the prerendered HTML shows the year the site was
   built (next.config.ts sets NEXT_PUBLIC_BUILD_YEAR), then the page corrects itself on load. Server and first client render use
   the same value, so there is no hydration mismatch, and nothing here needs editing each January. */
const subscribe = () => () => {};
const BUILD_YEAR = process.env.NEXT_PUBLIC_BUILD_YEAR ?? "";

export function CopyrightYear() {
  return <>{useSyncExternalStore(subscribe, () => String(istYearOf(Date.now())), () => BUILD_YEAR)}</>;
}
