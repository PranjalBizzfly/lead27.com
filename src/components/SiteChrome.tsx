"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the site header/footer on the home page, which ships its own nav and footer (Landing). */
export function SiteChrome({ children }: { children: ReactNode }) {
  const p = usePathname();
  return p === "/" || p === "/lead27" || p === "/pricing" || p === "/site-map" || p === "/company/site-map" ||p.startsWith("/product/") || p.startsWith("/pricing/") ? null : <>{children}</>;
}
