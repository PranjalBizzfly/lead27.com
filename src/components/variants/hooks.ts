"use client";
import { useEffect, useRef, useState, type RefObject } from "react";

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reveal-on-scroll state. `armed` is false until the client has mounted, so server HTML is never hidden. */
export function useInView<T extends HTMLElement>(): [RefObject<T | null>, "in" | "out" | undefined] {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"in" | "out" | undefined>();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || typeof IntersectionObserver === "undefined") { queueMicrotask(() => setState("in")); return; }
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) { queueMicrotask(() => setState("in")); return; }
    queueMicrotask(() => setState("out"));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState("in"); io.disconnect(); } }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state];
}

/** Writes how far the element has been scrolled through (0..1) to its `--p` CSS variable. No re-renders. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / Math.max(1, r.height)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [ref]);
}

/** Index of the element (by id) currently crossing the middle of the viewport. */
export function useActiveId(ids: string[]) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((x): x is HTMLElement => !!x);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(ids.indexOf(e.target.id));
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ids]);
  return active;
}
