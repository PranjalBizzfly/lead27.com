"use client";

import { useEffect } from "react";

// Typewriter effect for every content heading (h1–h3 inside <main>, outside header/nav/footer).
// It only rewrites the nodeValue of the existing text nodes, never the DOM structure, so React
// keeps working with the same nodes. Opt out with data-no-type on the heading or an ancestor.
const SELECTOR = "main h1, main h2, main h3";
const SKIP = "header, nav, footer, [role=dialog], [data-no-type]";
const MS_PER_CHAR = 55;
const MAX_MS = 2400;

function opacityOf(el: HTMLElement) {
  let o = 1;
  for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
  return o;
}

function textNodes(el: Element) {
  const out: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.nodeValue?.trim()) out.push(n as Text);
  return out;
}

export default function TypingHeadings() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set<number>();

    const type = (el: HTMLElement) => {
      const nodes = textNodes(el);
      const full = nodes.map((n) => n.nodeValue ?? "");
      const total = full.reduce((s, t) => s + t.length, 0);
      if (!total) { el.classList.remove("is-typing-wait"); return; }
      const step = Math.max(22, Math.min(MS_PER_CHAR, MAX_MS / total));
      let shown = 0;
      el.classList.add("is-typing");
      el.classList.remove("is-typing-wait");
      const set = (count: number) => {
        let left = count;
        nodes.forEach((n, i) => {
          const v = full[i].slice(0, Math.max(0, left));
          left -= full[i].length;
          if (n.nodeValue !== v) n.nodeValue = v;
        });
      };
      const finish = () => {
        set(total);
        el.classList.remove("is-typing");
        el.style.minHeight = "";
      };
      let id = 0;
      const tick = () => {
        // React re-rendered the text meanwhile: stop and keep its value.
        if (nodes.some((n, i) => !el.contains(n) || !full[i].startsWith(n.nodeValue ?? ""))) {
          window.clearInterval(id); timers.delete(id);
          el.classList.remove("is-typing"); el.style.minHeight = "";
          return;
        }
        shown += 1;
        set(shown);
        if (shown >= total) { window.clearInterval(id); timers.delete(id); finish(); }
      };
      // Start from an empty heading, then wait until fade-in animations around it are done.
      set(0);
      const started = performance.now();
      const wait = () => {
        if (opacityOf(el) < 0.95 && performance.now() - started < 1500) { const w = window.setTimeout(wait, 60); timers.add(w); return; }
        const d = window.setTimeout(() => { id = window.setInterval(tick, step); timers.add(id); }, 150);
        timers.add(d);
      };
      wait();
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        type(e.target as HTMLElement);
      }
    }, { threshold: 0.2 });

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.typed || el.closest(SKIP)) return;
        el.dataset.typed = "1";
        // Reserve the final height so the page does not jump while typing.
        el.style.minHeight = `${el.offsetHeight}px`;
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) { type(el); return; }
        el.classList.add("is-typing-wait");
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect(); io.disconnect();
      timers.forEach((t) => { window.clearInterval(t); window.clearTimeout(t); });
    };
  }, []);

  return null;
}
