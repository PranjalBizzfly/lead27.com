"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the site header/footer on the home page, which ships its own nav and footer (Landing). */
export function SiteChrome({ children }: { children: ReactNode }) {
  const p = usePathname();
  return p === "/" || p === "/site-map" || p.startsWith("/product/") ? null : <>{children}</>;
}
