"use client";

import { useEffect } from "react";

// One tiny, render-less island that powers the inner-page depth effects through CSS variables:
//  - pointer tilt on .dz-tilt (cards, mockup), magnetic pull on .btn-magnetic (fine pointers only)
//  - pauses infinite CSS animations inside [data-dz-pause] while offscreen
//  - scroll-spy for the sticky table of contents (.toc-link[href^="#"])
// Mounted from several places; a module-level counter keeps the listeners bound once.
let mounted = 0;
let teardown: (() => void) | null = null;

function start(): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const cleanups: (() => void)[] = [];

  // Offscreen pause
  const pauseIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.dzOff = e.isIntersecting ? "" : "1")),
    { rootMargin: "120px" },
  );
  const watchPause = () => document.querySelectorAll<HTMLElement>("[data-dz-pause]").forEach((el) => pauseIO.observe(el));
  watchPause();
  cleanups.push(() => pauseIO.disconnect());

  // Scroll spy
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-link[href^="#"]'));
  if (links.length) {
    const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const visible = new Set<string>();
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const first = links.find((a) => visible.has(decodeURIComponent(a.hash.slice(1))));
        if (first) links.forEach((a) => (a.dataset.active = a === first ? "true" : "false"));
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    byId.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    cleanups.push(() => spy.disconnect());
  }

  // Pointer effects
  let tiltEl: HTMLElement | null = null;
  let magEl: HTMLElement | null = null;
  let raf = 0;
  let last: PointerEvent | null = null;
  const reset = (el: HTMLElement | null, props: string[]) => el && props.forEach((p) => el.style.removeProperty(p));
  const frame = () => {
    raf = 0;
    const e = last;
    if (!e) return;
    const t = e.target instanceof Element ? e.target : null;
    const nextTilt = t?.closest<HTMLElement>(".dz-tilt") ?? null;
    const nextMag = t?.closest<HTMLElement>(".btn-magnetic") ?? null;
    if (nextTilt !== tiltEl) { reset(tiltEl, ["--tilt", "--mx", "--my"]); tiltEl = nextTilt; }
    if (nextMag !== magEl) { reset(magEl, ["--tx", "--ty"]); magEl = nextMag; }
    if (tiltEl) {
      const r = tiltEl.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const max = Number(tiltEl.dataset.tilt || 6);
      const mag = Math.min(1, Math.hypot(x, y) * 2);
      tiltEl.style.setProperty("--tilt", `${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(mag * max).toFixed(2)}deg`);
      tiltEl.style.setProperty("--mx", x.toFixed(3));
      tiltEl.style.setProperty("--my", y.toFixed(3));
    }
    if (magEl) {
      const r = magEl.getBoundingClientRect();
      magEl.style.setProperty("--tx", `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
      magEl.style.setProperty("--ty", `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
    }
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce.matches || !fine.matches) return;
    last = e;
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const onLeave = () => {
    reset(tiltEl, ["--tilt", "--mx", "--my"]);
    reset(magEl, ["--tx", "--ty"]);
    tiltEl = magEl = null;
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  cleanups.push(() => {
    document.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    cancelAnimationFrame(raf);
    onLeave();
  });

  return () => cleanups.forEach((c) => c());
}

export function FxLayer() {
  useEffect(() => {
    mounted += 1;
    if (mounted === 1) teardown = start();
    return () => {
      mounted -= 1;
      if (mounted === 0 && teardown) { teardown(); teardown = null; }
    };
  }, []);
  return null;
}
