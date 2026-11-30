"use client";

/* Shared helpers for the homepage sections (icons, in-view pause, pointer tilt). Styles: src/app/landing.css (h27-*). */

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMotionValue, useReducedMotion, useSpring, type MotionValue } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export type IconKind =
  | "arrow" | "search" | "check" | "bolt" | "play" | "mail" | "phone" | "globe" | "pin" | "network" | "store"
  | "star" | "spark" | "send" | "layers" | "user" | "shield" | "export";

const PATHS: Record<IconKind, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  search: (<><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>),
  check: <path d="m5 12 4 4L19 6" />,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
  play: <path d="m9 5 11 7-11 7z" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>),
  phone: <path d="M6 3h4l1 5-3 2a15 15 0 0 0 6 6l2-3 5 1v4a3 3 0 0 1-3 3A18 18 0 0 1 3 6a3 3 0 0 1 3-3Z" />,
  globe: (<><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>),
  pin: (<><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></>),
  network: (<><circle cx="6" cy="7" r="2.5" /><circle cx="18" cy="7" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.3 8.3 10.8 16M15.7 8.3 13.2 16M8.5 7h7" /></>),
  store: (<><path d="M4 9h16l-1.5-5h-13z" /><path d="M5 9v11h14V9" /><path d="M10 20v-6h4v6" /></>),
  star: <path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />,
  layers: (<><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  shield: (<><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>),
  export: (<><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M4 15v5h16v-5" /></>),
};

export function Icon({ kind, size = 16, sw = 1.8 }: { kind: IconKind; size?: number; sw?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {PATHS[kind]}
    </svg>
  );
}

/** True while the element is (near) on screen. Used to pause CSS loops offscreen. */
export function useOnScreen<T extends Element>(ref: RefObject<T | null>, margin = "120px") {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return on;
}

/** Pointer-driven tilt for fine pointers only; inert on touch and with reduced motion. */
export function usePointerTilt<T extends HTMLElement>(max = 8): { ref: RefObject<T | null>; rx: MotionValue<number>; ry: MotionValue<number>; px: MotionValue<number>; py: MotionValue<number> } {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const ox = useMotionValue(0);
  const oy = useMotionValue(0);
  const rx = useSpring(tx, { stiffness: 90, damping: 18, mass: 0.6 });
  const ry = useSpring(ty, { stiffness: 90, damping: 18, mass: 0.6 });
  const px = useSpring(ox, { stiffness: 70, damping: 20 });
  const py = useSpring(oy, { stiffness: 70, damping: 20 });
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !window.matchMedia("(pointer: fine) and (min-width: 900px)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        tx.set(-ny * max);
        ty.set(nx * max);
        ox.set(nx);
        oy.set(ny);
      });
    };
    const leave = () => {
      tx.set(0); ty.set(0); ox.set(0); oy.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduced, max, tx, ty, ox, oy]);
  return { ref, rx, ry, px, py };
}

export function SampleTag({ children = "Sample Data" }: { children?: ReactNode }) {
  return <span className="h27-sample">{children}</span>;
}
