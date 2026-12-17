"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { usePub } from "@/lib/public-path";
import { useScroll } from "motion/react";
import { LandingHeader } from "@/components/landing/LandingHeader";
import type { SiteMenu } from "@/content/menu";

const THEME_KEY = "leadgen-theme";
const LOGIN_URL = "https://lead27.com/login";
const SIGNUP_URL = "https://lead27.com/signup";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/** The home page header, reused on every inner page so the whole site shares one header. */
export function InnerHeader({ menu }: { menu: SiteMenu }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const theme = useSyncExternalStore<"dark" | "light">(
    subscribe,
    () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"),
    () => "light",
  );
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const toggleTheme = useCallback(() => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }, []);
  const pub = usePub();
  const go = useCallback((url: string) => (/^https?:/.test(url) ? window.location.assign(url) : router.push(pub(url))), [router, pub]);
  return (
    <>
      <LandingHeader
        menu={menu}
        pathname={pathname}
        theme={theme}
        toggleTheme={toggleTheme}
        active=""
        scrolled={scrolled}
        progress={scrollYProgress}
        go={go}
        onHome={() => router.push("/")}
        onLogin={() => window.location.assign(LOGIN_URL)}
        onCta={() => window.location.assign(SIGNUP_URL)}
      />
      {/* Spacer for the fixed 72px header. */}
      <div aria-hidden style={{ height: 72 }} />
    </>
  );
}
