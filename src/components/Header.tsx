"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/nav";
import { MobileDrawer } from "@/components/MobileDrawer";

/** Lead27 logo: blue gradient rounded square with a white "L", plus the "Lead27" wordmark. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, background: "linear-gradient(135deg, #8ab8fc 0%, #5e9cf6 100%)" }}
      className="inline-flex shrink-0 items-center justify-center rounded-[9px] font-sans text-base font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]"
    >
      L
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      <span className={`font-sans text-xl font-bold tracking-tight ${light ? "text-paper" : "text-ink"}`}>Lead27</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = usePathname();

  // Close menus on navigation (pathname change).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    if (open || !openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openGroup]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1564px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="LEAD27 home"><Logo /></Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenGroup(item.label)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={openGroup === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                    className="rounded-md px-2 py-2 text-[13px] font-medium text-ink/80 hover:text-ink"
                  >
                    {item.label} <span aria-hidden className="text-brass">▾</span>
                  </button>
                ) : (
                  <Link href={item.href} className="rounded-md px-2 py-2 text-[13px] font-medium text-ink/80 hover:text-ink">
                    {item.label}
                  </Link>
                )}
                {item.children && openGroup === item.label && (
                  <ul className={`fade-up absolute top-full grid max-h-[75vh] overflow-y-auto rounded-xl border border-line bg-paper p-2 shadow-xl ${item.children.length > 20 ? "right-0 w-[46rem] grid-cols-3" : item.children.length > 8 ? "right-0 w-[32rem] grid-cols-2" : "left-0 w-72"}`}>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-lg px-3 py-1.5 text-sm hover:bg-paper-2">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/stay-informed" className="hidden rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper transition hover:bg-brass sm:inline-block">
            Stay Informed
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden className="text-2xl leading-none">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      <MobileDrawer open={open} onClose={() => { setOpen(false); setOpenGroup(null); }} id="mobile-menu" label="Menu" className="bg-paper text-ink xl:hidden">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-paper px-4">
          <Link href="/" aria-label="LEAD27 home" onClick={() => setOpen(false)}><Logo /></Link>
          <button type="button" aria-label="Close Menu" onClick={() => setOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-md">
            <span aria-hidden className="text-2xl leading-none">×</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="px-4 pb-10">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.label} className="py-3">
                <Link href={item.href} className="font-display text-xl">{item.label}</Link>
                {item.children && (
                  <ul className="mt-2 grid gap-1 pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block py-1.5 text-sm text-muted hover:text-ink">{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href="/stay-informed" className="mt-6 block rounded-full bg-ink px-5 py-3 text-center text-paper">Stay Informed</Link>
        </nav>
      </MobileDrawer>
    </header>
  );
}
