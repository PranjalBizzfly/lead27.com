"use client";

import { useEffect } from "react";

/* Tells Master Dashboard's Help panel the site's light/dark mode. Both theme toggles (InnerHeader and
   Landing) switch html[data-theme], so watching that attribute covers every change. The starting mode
   is set before md.js loads by the inline script in app/layout.tsx (window.__mdMode). */
export function MdThemeSync() {
  useEffect(() => {
    const html = document.documentElement;
    const send = () => {
      const mode = html.getAttribute("data-theme") === "light" ? "light" : "dark";
      window.__mdMode = mode;
      window.__md?.setMode?.(mode);
    };
    send();
    const mo = new MutationObserver(send);
    mo.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return null;
}
