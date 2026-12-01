"use client";

/* Cinematic brand intro (homepage, first visit per session).
   The pre-paint script in app/layout.tsx sets html[data-intro="on"] only on "/" when the session flag is
   absent and reduced motion is off. CSS paints a solid cover until this component mounts; nothing here
   renders on the server, so the homepage HTML stays intact beneath.
   Story: dolly through scattered business signals -> they converge into three source constellations ->
   sample lead cards resolve -> everything condenses into the Lead27 mark -> light sweep -> depth zoom out. */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import "./intro.css";

const KEY = "l27-intro-seen";
const TOTAL = 5000; // ms until exit starts
const EXIT = 750;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
  return () => mo.disconnect();
}
const getSnap = () => document.documentElement.getAttribute("data-intro") ?? "";
const getServerSnap = () => "";

type P = { x: number; y: number; z: number; tx: number; ty: number; c: number; s: number; d: number };

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeIO = (t: number) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

const COLORS = ["127,176,255", "139,123,255", "56,214,196"];

function runCanvas(cv: HTMLCanvasElement, start: number, isExiting: () => boolean) {
  const ctx = cv.getContext("2d");
  if (!ctx) return () => {};
  let w = 0, h = 0, raf = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const n = w < 640 ? 130 : 240;
  const pts: P[] = [];
  for (let i = 0; i < n; i++) {
    const c = i % 3;
    /* Constellation target: three clusters (one per source), in units of min(w,h). */
    const cx = [-0.42, 0, 0.42][c], cy = [0.06, -0.14, 0.06][c];
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.17;
    pts.push({
      x: (Math.random() - 0.5) * 2600, y: (Math.random() - 0.5) * 1600, z: 200 + Math.random() * 2800,
      tx: cx + Math.cos(a) * r, ty: cy + Math.sin(a) * r * 0.8, c, s: 0.6 + Math.random() * 1.6, d: Math.random(),
    });
  }

  const frame = (now: number) => {
    const t = now - start;
    const m = Math.min(w, h);
    const f = 520;
    const camZ = ease(t / 1900) * 900; // dolly forward
    const conv = easeIO(span(t, 1300, 2700)); // gather into constellations
    const fuse = easeIO(span(t, 2900, 3700)); // condense to the mark
    const fade = isExiting() ? 1 : span(t, 3700, 4300);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const sx: number[] = new Array(n), sy: number[] = new Array(n);
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      let z = p.z - camZ;
      if (z < 60) z += 2800;
      const k = f / z;
      const fx = w / 2 + p.x * k, fy = h / 2 + p.y * k;
      const gx = w / 2 + p.tx * m, gy = h / 2 + p.ty * m;
      const x1 = fx + (gx - fx) * conv, y1 = fy + (gy - fy) * conv;
      const x = x1 + (w / 2 - x1) * fuse, y = y1 + (h / 2 - 0.02 * m - y1) * fuse;
      sx[i] = x; sy[i] = y;
      const size = (1 - conv) * Math.min(k * p.s * 2.2, 4) + conv * p.s * 1.2;
      const alpha = Math.min(1, (1 - conv) * Math.min(1, k * 2.2) + conv * (0.55 + 0.45 * Math.sin(t / 260 + p.d * 6))) * (1 - fade);
      if (alpha <= 0.01) continue;
      ctx.fillStyle = `rgba(${COLORS[p.c]},${alpha})`;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.4, size), 0, 6.283); ctx.fill();
      if ((1 - conv) > 0.3 && k > 0.6) { // streaks while dollying
        ctx.strokeStyle = `rgba(${COLORS[p.c]},${alpha * 0.35})`;
        ctx.lineWidth = size * 0.8;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(w / 2 + (x - w / 2) * 0.93, h / 2 + (y - h / 2) * 0.93); ctx.stroke();
      }
    }
    /* Constellation links within each cluster. */
    const link = conv * (1 - fuse) * (1 - fade);
    if (link > 0.02) {
      const lim = (0.075 * m) ** 2;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < n; i += 2) for (let j = i + 3; j < n; j += 3) {
        if (pts[i].c !== pts[j].c) continue;
        const dx = sx[i] - sx[j], dy = sy[i] - sy[j], dd = dx * dx + dy * dy;
        if (dd > lim) continue;
        ctx.strokeStyle = `rgba(${COLORS[pts[i].c]},${link * 0.32 * (1 - dd / lim)})`;
        ctx.beginPath(); ctx.moveTo(sx[i], sy[i]); ctx.lineTo(sx[j], sy[j]); ctx.stroke();
      }
    }
    /* Core flare as the signals condense. */
    const core = fuse * (1 - fade * 0.6);
    if (core > 0.01) {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, m * 0.35);
      g.addColorStop(0, `rgba(160,200,255,${0.5 * core})`);
      g.addColorStop(1, "rgba(40,80,200,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = "source-over";
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
}

function Intro() {
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    const html = document.documentElement;
    html.setAttribute("data-intro", "out"); // unlocks scroll + lets the hero entrance play
    window.dispatchEvent(new Event("l27:intro-end"));
    window.setTimeout(() => html.removeAttribute("data-intro"), EXIT);
  }, []);

  useEffect(() => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked: intro may replay, harmless */ }
    const start = performance.now();
    const stop = canvasRef.current ? runCanvas(canvasRef.current, start, () => exitingRef.current) : () => {};
    const timer = window.setTimeout(finish, TOTAL);
    skipRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { stop(); window.clearTimeout(timer); window.removeEventListener("keydown", onKey); };
  }, [finish]);

  return (
    <div
      className="bi-root"
      data-exit={exiting}
      role="dialog"
      aria-modal="true"
      aria-label="Lead27 intro"
      onPointerDown={finish}
    >
      <canvas ref={canvasRef} className="bi-canvas" aria-hidden="true" />
      <div className="bi-vignette" aria-hidden="true" />
      <div className="bi-cards" aria-hidden="true">
        <div className="bi-card is-1"><i /><span><b /><b /></span><em /></div>
        <div className="bi-card is-2"><i /><span><b /><b /></span><em /></div>
        <div className="bi-card is-3"><i /><span><b /><b /></span><em /></div>
      </div>
      <div className="bi-brand" aria-hidden="true">
        <span className="bi-mark"><span>L</span></span>
        <span className="bi-word">Lead27</span>
        <span className="bi-sweep" />
      </div>
      <p className="bi-caption" aria-hidden="true">Signals In. Qualified Leads Out.</p>
      <button ref={skipRef} type="button" className="bi-skip" onPointerDown={(e) => e.stopPropagation()} onClick={finish}>
        Skip Intro
      </button>
    </div>
  );
}

export function BrandIntro() {
  const state = useSyncExternalStore(subscribe, getSnap, getServerSnap);
  if (state === "") return null;

  return <Intro />;
}
