"use client";

import { useEffect, useState } from "react";

/* Sticky "On this page" bar for legal pages: jumps to a section and highlights the one being read. */
export function LegalBar({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = items.find((i) => seen.get(i.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-25% 0px -55% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    setActive(id);
  };
  return (
    <nav className="lg-bar" aria-label="On this page">
      <span className="lg-bar-l">On this page</span>
      <div className="lg-bar-t">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} data-on={active === i.id} aria-current={active === i.id ? "location" : undefined} onClick={go(i.id)}>{i.label}</a>
        ))}
      </div>
    </nav>
  );
}
