"use client";

/* Homepage depth layer: parallax backdrop, scroll-linked section rise, delegated pointer tilt,
   animated gradient edges and magnetic CTAs. CSS 3D + motion only. Styles: depth.css (d3-*). */

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import "./depth.css";

/* Cards that get pointer tilt + gradient edge. Hero cards are handled by the hero scene itself. */
const TILT = [
  ".h27-src",
  ".h27-pipe-card",
  ".h28-card",
  ".l27-pipeline-card",
  ".ls-media-stage",
  "[data-section=pricing] .lpx-card",
  "[data-section=contact] .lpx-card",
].join(",");
/* Cards that only get the gradient edge (no tilt), e.g. FAQ rows. */
const EDGE_ONLY = "[data-section=faq] .lpx-card";
const MAGNET = ".l27-primary,.l27-secondary,.lpx-btn-primary";

function canPoint() {
  return window.matchMedia("(pointer: fine) and (hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ensureEdge(el: HTMLElement) {
  if (el.querySelector(":scope > .d3-edge")) return;
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  const s = document.createElement("span");
  s.className = "d3-edge";
  s.setAttribute("aria-hidden", "true");
  el.appendChild(s);
}

/** Mount once inside .h27-home. Renders the parallax backdrop and wires delegated pointer effects. */
export function HomeDepth() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 22, mass: 0.5 });
  const yA = useTransform(p, [0, 1], ["0vh", "-38vh"]);
  const yB = useTransform(p, [0, 1], ["0vh", "-70vh"]);
  const yC = useTransform(p, [0, 1], ["0vh", "-18vh"]);
  const gridY = useTransform(p, [0, 1], [0, -320]);

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root || !canPoint()) return;
    let cur: HTMLElement | null = null;
    let frame = 0;
    const reset = (el: HTMLElement) => {
      el.classList.remove("d3-on");
      el.style.setProperty("--d3-ang", "0deg");
    };
    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const tilt = t?.closest<HTMLElement>(TILT) ?? null;
      const card = tilt ?? t?.closest<HTMLElement>(EDGE_ONLY) ?? null;
      if (card !== cur) {
        if (cur) reset(cur);
        cur = card;
        if (card) {
          ensureEdge(card);
          card.classList.add("d3-on");
          if (tilt) {
            card.classList.add("d3-tilt");
            const parent = card.parentElement;
            if (parent && getComputedStyle(parent).perspective === "none") parent.style.perspective = "1400px";
          }
        }
      }
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const nx = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
        const ny = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
        card.style.setProperty("--d3-mx", `${(nx * 100).toFixed(1)}%`);
        card.style.setProperty("--d3-my", `${(ny * 100).toFixed(1)}%`);
        if (!tilt) return;
        const ax = -(ny - 0.5);
        const ay = nx - 0.5;
        const mag = Math.hypot(ax, ay);
        if (mag < 0.01) return card.style.setProperty("--d3-ang", "0deg");
        /* Larger cards tilt less so big media panels stay calm. */
        const max = r.width > 520 ? 3.5 : 7;
        card.style.setProperty("--d3-axis", `${(ax / mag).toFixed(3)} ${(ay / mag).toFixed(3)} 0`);
        card.style.setProperty("--d3-ang", `${(Math.min(mag / 0.707, 1) * max).toFixed(2)}deg`);
      });
    };
    const leave = () => {
      if (cur) reset(cur);
      cur = null;
    };

    /* Magnetic CTAs: the button drifts a few px toward the pointer. */
    let mag: HTMLElement | null = null;
    const magMove = (e: PointerEvent) => {
      const b = (e.target as Element | null)?.closest<HTMLElement>(MAGNET) ?? null;
      if (mag && mag !== b) mag.style.translate = "";
      mag = b;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      b.classList.add("d3-magnet");
      b.style.translate = `${(dx * 0.18).toFixed(1)}px ${(dy * 0.28).toFixed(1)}px`;
    };
    const magLeave = () => {
      if (mag) mag.style.translate = "";
      mag = null;
    };

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointermove", magMove);
    root.addEventListener("pointerleave", magLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointermove", magMove);
      root.removeEventListener("pointerleave", magLeave);
    };
  }, []);

  return (
    <div ref={ref} className="d3-backdrop" aria-hidden="true">
      <div className="d3-backdrop-pin">
        <motion.div className="d3-plane" style={reduced ? undefined : { y: gridY }} />
        <motion.span className="d3-orb d3-orb-a" style={reduced ? undefined : { y: yA }} />
        <motion.span className="d3-orb d3-orb-b" style={reduced ? undefined : { y: yB }} />
        <motion.span className="d3-orb d3-orb-c" style={reduced ? undefined : { y: yC }} />
      </div>
    </div>
  );
}

/** Section wrapper that tilts back and rises into place as it scrolls into view (transform only, no layout shift). */
export function Rise({ children, tilt = 7 }: { children: ReactNode; tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 45%"] });
  const s = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const rotateX = useTransform(s, [0, 1], [tilt, 0]);
  const y = useTransform(s, [0, 1], [48, 0]);
  const scale = useTransform(s, [0, 1], [0.97, 1]);
  /* Same element either way so hydration matches; reduced motion just drops the transforms. */
  return (
    <motion.div ref={ref} className="d3-rise" style={reduced ? undefined : { rotateX, y, scale, transformPerspective: 1600, transformOrigin: "50% 0%" }}>
      {children}
    </motion.div>
  );
}
