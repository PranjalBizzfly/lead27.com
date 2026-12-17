"use client";

import { useEffect } from "react";
import "./page-motion.css";

/* Motion for text-heavy inner pages, in the same language as the home page: a scroll-progress line, headings that
   wipe in and draw their accent line, paragraphs that rise one after another, chips that step in from alternating sides, and a soft light that follows the pointer over cards.
   Everything is switched on by JS (html[data-pm]) so the page is fully readable without it, and it all stands down
   under prefers-reduced-motion. */
export function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // Scroll progress
    let raf = 0;
    const bar = document.querySelector<HTMLElement>(".pm-progress");
    const paint = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      bar?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    cleanups.push(() => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(raf); });

    if (!reduce) {
      root.setAttribute("data-pm", "");
      cleanups.push(() => root.removeAttribute("data-pm"));

      // Stagger chips inside each list, then reveal headings, chips and cards as they enter the viewport.
      document.querySelectorAll<HTMLElement>(".pm .prose-lead").forEach((box) =>
        Array.from(box.children).forEach((p, i) => (p as HTMLElement).style.setProperty("--i", String(Math.min(i, 6)))),
      );
      document.querySelectorAll<HTMLElement>(".pm ul").forEach((ul) =>
        Array.from(ul.children).forEach((li, i) => (li as HTMLElement).style.setProperty("--i", String(Math.min(i, 8)))),
      );
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = "1"; io.unobserve(e.target); } }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0 } /* 0, not a ratio: a clipped heading has no visible area yet */,
      );
      document.querySelectorAll(".pm h2, .pm .prose-lead p, .pm .chip-item").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // Pointer-following light on cards
    if (fine && !reduce) {
      const move = (e: PointerEvent) => {
        const t = e.target instanceof Element ? e.target.closest<HTMLElement>(".pm .glass, .pm .chip-item") : null;
        if (!t) return;
        const r = t.getBoundingClientRect();
        t.style.setProperty("--px", `${e.clientX - r.left}px`);
        t.style.setProperty("--py", `${e.clientY - r.top}px`);
      };
      document.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => document.removeEventListener("pointermove", move));
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <>
      <div className="pm-progress" aria-hidden="true"><i /></div>
      <div className="pm-orbs" aria-hidden="true"><i /><i /><i /></div>
    </>
  );
}
