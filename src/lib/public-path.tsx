"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";

/* Menu data uses internal page ids (e.g. /about/our-story); the public URL is /company/about/our-story (see content/urls.ts).
   Linking to the internal id costs every visitor a 308 redirect, so links are resolved to the public URL here.
   The map is computed once on the server and only holds the paths that differ. */
const Ctx = createContext<Record<string, string>>({});

export function PublicPathProvider({ map, children }: { map: Record<string, string>; children: ReactNode }) {
  return <Ctx.Provider value={map}>{children}</Ctx.Provider>;
}

/** Returns a function that turns an internal path (with optional ?query / #hash) into its public URL. Other URLs pass through. */
export function usePub() {
  const map = useContext(Ctx);
  return useCallback(
    (href: string) => {
      if (!href.startsWith("/") || href.startsWith("//")) return href;
      const i = href.search(/[?#]/);
      const base = i < 0 ? href : href.slice(0, i);
      return (map[base] ?? base) + (i < 0 ? "" : href.slice(i));
    },
    [map],
  );
}
