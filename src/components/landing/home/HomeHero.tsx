"use client";

/* Homepage hero: server-rendered copy + a CSS 3D / SVG "lead intelligence" scene (no WebGL). */

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";
import { EASE, Icon, SampleTag, useOnScreen, usePointerTilt } from "./shared";
import "./hero-polish.css";

type Go = (to: "apply" | "login") => void;

/* Node positions in a 600 x 540 viewBox; the core sits at 300,270. */
const NODES = [
  [92, 118], [512, 96], [548, 330], [470, 470], [120, 430], [60, 280], [300, 52], [330, 500],
] as const;

function Layer({ depth, px, py, className, children }: { depth: number; px: MotionValue<number>; py: MotionValue<number>; className: string; children: ReactNode }) {
  const x = useTransform(px, (v) => v * depth * 26);
  const y = useTransform(py, (v) => v * depth * 20);
  return (
    <motion.div className={className} style={{ x, y, translateZ: depth * 40 }}>
      {children}
    </motion.div>
  );
}

function Scene({ rx, ry, px, py }: { rx: MotionValue<number>; ry: MotionValue<number>; px: MotionValue<number>; py: MotionValue<number> }) {
  return (
    <motion.div className="h27-stage" style={{ rotateX: rx, rotateY: ry }}>
      <svg className="h27-net" viewBox="0 0 600 540" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="h27-core-g" cx="50%" cy="42%" r="60%">
            <stop offset="0" stopColor="var(--h27-core-1)" />
            <stop offset=".55" stopColor="var(--h27-core-2)" />
            <stop offset="1" stopColor="var(--h27-core-3)" />
          </radialGradient>
          <linearGradient id="h27-line-g" x1="0" x2="1">
            <stop offset="0" stopColor="var(--h27-accent)" stopOpacity="0" />
            <stop offset=".5" stopColor="var(--h27-accent)" stopOpacity=".9" />
            <stop offset="1" stopColor="var(--h27-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse className="h27-orbit h27-orbit-a" cx="300" cy="270" rx="236" ry="92" />
        <ellipse className="h27-orbit h27-orbit-b" cx="300" cy="270" rx="176" ry="176" />
        <ellipse className="h27-orbit h27-orbit-c" cx="300" cy="270" rx="120" ry="208" />
        {NODES.map(([x, y], i) => (
          <g key={i}>
            <path className="h27-link" d={`M300 270 Q ${(300 + x) / 2 + (i % 2 ? 40 : -40)} ${(270 + y) / 2 - 30} ${x} ${y}`} />
            <path className="h27-pulse" style={{ animationDelay: `${i * 0.55}s` }} d={`M300 270 Q ${(300 + x) / 2 + (i % 2 ? 40 : -40)} ${(270 + y) / 2 - 30} ${x} ${y}`} />
            <circle className="h27-node" cx={x} cy={y} r={i % 3 === 0 ? 5 : 3.5} style={{ animationDelay: `${i * 0.4}s` }} />
          </g>
        ))}
        <circle cx="300" cy="270" r="74" fill="url(#h27-core-g)" className="h27-core" />
        <circle cx="300" cy="270" r="96" className="h27-core-ring" />
      </svg>
      <div className="h27-core-label" aria-hidden="true">
        <Icon kind="spark" size={18} />
        <span>AI Scoring</span>
      </div>

      <Layer depth={1.4} px={px} py={py} className="h27-card h27-card-profile">
        <div className="h27-card-head">
          <span className="h27-avatar">CC</span>
          <div>
            <b>Cosmodental Clinic</b>
            <small>Dental care · Pune, India</small>
          </div>
          <span className="h27-pill-ok"><Icon kind="check" size={11} sw={2.4} />Enriched</span>
        </div>
        <div className="h27-rows">
          <span><Icon kind="phone" size={12} />+91 98XX XXX XXX</span>
          <span><Icon kind="mail" size={12} />contact@example.com</span>
          <span><Icon kind="globe" size={12} />Active SSL</span>
        </div>
        <SampleTag />
      </Layer>

      <Layer depth={2} px={px} py={py} className="h27-card h27-card-score">
        <small>AI Lead Score</small>
        <div className="h27-score">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="18" className="h27-score-track" />
            <circle cx="22" cy="22" r="18" className="h27-score-fill" pathLength={100} strokeDasharray="88 100" />
          </svg>
          <b>88</b>
        </div>
        <SampleTag>Sample</SampleTag>
      </Layer>

      <Layer depth={1} px={px} py={py} className="h27-card h27-card-float h27-card-tl">
        <span className="h27-float-ico"><Icon kind="bolt" /></span>
        <div>
          <small>Less Research. More Context.</small>
          <b>Enrichment, In One Workspace</b>
        </div>
      </Layer>

      <Layer depth={1.2} px={px} py={py} className="h27-card h27-card-float h27-card-br">
        <span className="h27-float-ico is-ok"><Icon kind="check" /></span>
        <div>
          <small>Ready For Your Next Step</small>
          <b>Business And Contact Details, Organised</b>
        </div>
      </Layer>

      <span className="h27-sweep" aria-hidden="true" />
      <Layer depth={0.7} px={px} py={py} className="h27-chip-src h27-chip-a"><Icon kind="pin" size={13} />Google Maps</Layer>
      <Layer depth={0.9} px={px} py={py} className="h27-chip-src h27-chip-b"><Icon kind="network" size={13} />LinkedIn</Layer>
      <Layer depth={0.6} px={px} py={py} className="h27-chip-src h27-chip-c"><Icon kind="store" size={13} />IndiaMART</Layer>
    </motion.div>
  );
}

export function HomeHero({ onWatchDemo }: { onEnter: Go; onWatchDemo: () => void }) {
  const reduced = useReducedMotion();
  const { ref, rx, ry, px, py } = usePointerTilt<HTMLElement>(7);
  const on = useOnScreen(ref, "0px");
  /* Scroll-linked exit: the scene tips back and sinks as the hero scrolls away. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const exitRX = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  return (
    <section className="l27-hero h27-hero" data-section="home" id="home" ref={ref}>
      <div className="h27-hero-bg" aria-hidden="true" />
      <div className="lpx-container l27-hero-grid h27-hero-grid">
        <div className="l27-hero-copy h27-hero-copy">
          <div className="l27-announcement">
            <span /> Prospecting For Ambitious Sales Teams
          </div>
          <h1>
            Find Better Leads. <span>Start Better Conversations.</span>
          </h1>
          <p>Find businesses, enrich contacts, and manage outreach in one workspace.</p>
          <div className="l27-hero-actions">
            <button type="button" className="l27-secondary" onClick={onWatchDemo}>
              <span className="l27-play"><Icon kind="play" size={12} /></span> Watch The Demo
            </button>
          </div>
          <ul className="h27-hero-facts" aria-label="Lead sources">
            <li><Icon kind="pin" size={14} />Google Maps</li>
            <li><Icon kind="network" size={14} />LinkedIn</li>
            <li><Icon kind="store" size={14} />IndiaMART</li>
          </ul>
        </div>
        <motion.div
          className="h27-scene"
          data-active={on}
          role="img"
          aria-label="Illustration: lead sources connect to an AI scoring core that produces enriched, scored sample lead cards"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          style={reduced ? undefined : { rotateX: exitRX, y: exitY, transformPerspective: 1400 }}
        >
          <Scene rx={rx} ry={ry} px={px} py={py} />
        </motion.div>
      </div>
      <button type="button" className="h27-cue" aria-label="Scroll down to the next section" onClick={() => document.getElementById("awards")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
        <svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </button>
    </section>
  );
}
