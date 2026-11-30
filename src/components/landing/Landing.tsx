"use client";

/* Home page ported 1:1 from lead27.com (Landing chunk). Styles live in src/app/landing.css. */

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { FieldError, PhoneField, useValidatedForm } from "@/components/FormFields";
import { DEFAULT_COUNTRY, findCountry } from "@/lib/countries";
import { clean } from "@/lib/validation";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import type { SiteMenu } from "@/content/menu";
import { useRouter } from "next/navigation";
import { LandingHeader } from "./LandingHeader";

/* ---------- config ---------- */
export const SIGNUP_URL = "https://lead27.com/signup";
export const LOGIN_URL = "https://lead27.com/login";
const API_BASE = "https://blizz-fly-new-1-lead-generation.o24szc.easypanel.host";
const THEME_KEY = "leadgen-theme";

const EASE_A = [0.16, 1, 0.3, 1] as const;
export const EASE = [0.22, 1, 0.36, 1] as const;

type Theme = "dark" | "light";
export type Go = (to: "apply" | "login") => void;

function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"),
    () => "dark",
  );
  // Cross-tab sync, as on lead27.com.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_KEY && (e.newValue === "light" || e.newValue === "dark")) document.documentElement.setAttribute("data-theme", e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  // Theme switch with the site's overlay-reveal fade (CSS in landing.css).
  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    const next: Theme = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme-transitioning", "true");
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    html.setAttribute("data-theme-transition-reveal", "true");
    window.setTimeout(() => {
      html.removeAttribute("data-theme-transitioning");
      html.removeAttribute("data-theme-transition-reveal");
    }, 190);
  }, []);
  return { theme, toggleTheme };
}

const noopSubscribe = () => () => {};
export function useSlide() {
  const reduced = useReducedMotion();
  const x = useSyncExternalStore(
    noopSubscribe,
    () => (window.innerWidth <= 640 ? 26 : window.innerWidth <= 1024 ? 40 : 56),
    () => 56,
  );
  return reduced ? { x: 0, reduced: true } : { x, reduced: false };
}

function formatMoney(v: number, currency = "INR") {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(v);
  } catch {
    return `₹${v}`;
  }
}

/* ---------- shared heading ---------- */
export function SectionHeading({ kicker, title, description, gradient, align = "center" }: { kicker?: string; title?: string; description?: string; gradient?: string; align?: "center" | "left" }) {
  const c = align === "center";
  const { x, reduced } = useSlide();
  const vp = { once: true, amount: 0.2 };
  return (
    <div className="mx-auto" style={{ textAlign: c ? "center" : "left", maxWidth: c ? 720 : "none", marginInline: c ? "auto" : 0 }}>
      {kicker && (
        <motion.span className="lpx-eyebrow" initial={{ opacity: 0, x }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ duration: reduced ? 0.01 : 0.55, ease: EASE_A }}>
          {kicker}
        </motion.span>
      )}
      {title && (
        <motion.h2
          initial={{ opacity: 0, x }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={vp}
          transition={{ delay: reduced ? 0 : 0.08, duration: reduced ? 0.01 : 0.6, ease: EASE_A }}
          className="font-bold leading-[1.15] tracking-[-0.03em]"
          style={{ fontSize: "clamp(28px, 3.4vw, 40px)", color: "var(--text)", marginTop: kicker ? 14 : 0, textWrap: "balance" }}
        >
          {title}
          {gradient && (
            <>
              {" "}
              <span className="lpx-grad-text">{gradient}</span>
            </>
          )}
        </motion.h2>
      )}
      {description && (
        <motion.p
          initial={{ opacity: 0, x }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={vp}
          transition={{ delay: reduced ? 0 : 0.16, duration: reduced ? 0.01 : 0.55, ease: EASE_A }}
          className="font-medium leading-relaxed mt-5 lpx-copy"
          style={{ fontSize: "16px", maxWidth: 620, marginLeft: c ? "auto" : 0, marginRight: c ? "auto" : 0 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

const ArrowRight = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);
export const CheckPoly = ({ size, sw }: { size: number; sw: string }) => (
  <svg className="lpx-check" width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

/* ---------- pricing ---------- */
type Plan = { id: string; name: string; desc: string; monthlyPrice: number; yearlyPrice: number | null; currency: string; features: string[]; featured: boolean; cta: string };
const PLANS: Plan[] = [
  { id: "free", name: "Free", desc: "For small teams just getting started with lead generation.", monthlyPrice: 0, yearlyPrice: null, currency: "INR", features: ["3 scrape queries", "Website enrichment", "Lead dashboard & CSV export", "1 admin user"], featured: false, cta: "Start Free" },
  { id: "growth", name: "Growth", desc: "For growing teams that need deeper insights and automation.", monthlyPrice: 2999, yearlyPrice: null, currency: "INR", features: ["50 scrape queries / mo", "AI lead scoring & outreach", "Full team & 7 role modules", "SEO & website-build reports", "Per-org API keys"], featured: true, cta: "Start Growth" },
  { id: "scale", name: "Scale", desc: "For high-volume operations that demand dedicated infrastructure.", monthlyPrice: 9999, yearlyPrice: null, currency: "INR", features: ["Unlimited queries", "Distributed scrape fleet", "Multi-source (LinkedIn, IndiaMART)", "Priority support & SLA", "Dedicated success manager"], featured: false, cta: "Choose Scale" },
];

function PriceTicker({ value, currency, suffix, featured }: { value: number; currency: string; suffix?: string; featured: boolean }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 15 });
  const [n, setN] = useState(0);
  useEffect(() => {
    mv.set(0);
    const t = setTimeout(() => mv.set(value), 80);
    return () => clearTimeout(t);
  }, [value, mv]);
  useEffect(() => spring.on("change", (v) => setN(Math.round(v))), [spring]);
  return (
    <span className="tabular-nums inline-flex items-baseline gap-1">
      <span className="font-black tracking-[-0.04em] leading-none" style={{ fontSize: "clamp(38px, 4.5vw, 54px)", color: featured ? "var(--primary)" : "var(--text)" }}>
        {formatMoney(n, currency)}
      </span>
      {suffix && (
        <span className="font-semibold" style={{ fontSize: 20, color: "var(--text-faint)" }}>
          {suffix}
        </span>
      )}
    </span>
  );
}

function PlanCard({ plan, billing, index, onEnter, onContact }: { plan: Plan; billing: string; index: number; onEnter: Go; onContact: () => void }) {
  const talk = plan.cta.toLowerCase().includes("talk");
  const annual = billing === "annual" && plan.yearlyPrice !== null;
  const price = annual ? Math.round((plan.yearlyPrice as number) / 12) : plan.monthlyPrice;
  const note = annual && (plan.yearlyPrice as number) > 0 ? `${formatMoney(plan.yearlyPrice as number, plan.currency)}/yr billed annually` : null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: EASE }}
      whileHover={{ y: -6 }}
      className="lpx-card flex flex-col"
      style={{
        padding: 32,
        background: plan.featured ? "var(--lpx-grad-soft)" : "var(--surface)",
        borderColor: plan.featured ? "var(--lpx-hover-border)" : "var(--border)",
        boxShadow: plan.featured ? "var(--lpx-card-hover-shadow)" : "var(--shadow)",
      }}
    >
      {plan.featured && (
        <span className="absolute -top-3 right-6 z-10 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase text-white" style={{ background: "var(--lpx-grad)", boxShadow: "0 6px 16px -6px rgba(99,102,241,0.6)" }}>
          Most Popular
        </span>
      )}
      <h3 className="font-extrabold tracking-[-0.02em]" style={{ fontSize: 27, color: "var(--text)" }}>{plan.name}</h3>
      <p className="mt-1.5" style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.5 }}>{plan.desc}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <PriceTicker key={`${billing}-${plan.name}-${plan.currency}`} value={price} currency={plan.currency} suffix="/mo" featured={plan.featured} />
      </div>
      {note && <p className="mt-1" style={{ fontSize: 13, color: "var(--text-faint)" }}>{note}</p>}
      <div className="flex flex-col gap-3 mt-6 mb-7 flex-1">
        {plan.features.map((f) => (
          <div key={f} className="flex gap-3 items-start">
            <span className="mt-0.5"><CheckPoly size={18} sw="2.4" /></span>
            <span style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.4 }}>{f}</span>
          </div>
        ))}
      </div>
      <motion.button whileTap={{ scale: 0.98 }} onClick={() => (talk ? onContact() : onEnter("apply"))} className={`lpx-btn w-full ${plan.featured ? "lpx-btn-primary" : "lpx-btn-ghost"}`}>
        <span className="relative z-10 inline-flex items-center gap-2">
          {plan.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      </motion.button>
    </motion.div>
  );
}

export function Pricing({ onEnter, onContact }: { onEnter: Go; onContact: () => void }) {
  const [billing, setBilling] = useState("monthly");
  const plans = PLANS;
  const hasAnnual = plans.some((p) => p.monthlyPrice > 0 && (p.yearlyPrice ?? 0) > 0);
  const savings = plans.filter((p) => p.monthlyPrice > 0 && (p.yearlyPrice ?? 0) > 0).map((p) => Math.round((1 - (p.yearlyPrice as number) / (p.monthlyPrice * 12)) * 100)).filter((s) => s > 0);
  const max = savings.length ? Math.max(...savings) : 0;
  const saveLabel = savings.length ? (savings.every((s) => s === max) ? `Save ${max}%` : `Save up to ${max}%`) : null;
  const eff = hasAnnual ? billing : "monthly";
  return (
    <section className="lpx-section relative overflow-hidden">
      <div className="lpx-dots" aria-hidden="true" />
      <div className="lpx-container relative z-10">
        <SectionHeading kicker="Pricing" title="Simple, Honest Pricing" description="Choose the perfect plan for your team. Scale as you grow. No hidden fees. Cancel before renewal and your plan runs to the end of the period you paid for." />
        {hasAnnual && (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.35, ease: EASE }} className="flex justify-center mt-10">
            <div className="relative flex items-center rounded-full p-1" style={{ width: "100%", maxWidth: 300, height: 50, background: "var(--surface-2)", border: "1px solid var(--border)" }}>
              <motion.div animate={{ left: billing === "monthly" ? 4 : "calc(50% + 0px)" }} transition={{ type: "spring", stiffness: 500, damping: 35 }} className="absolute top-1 bottom-1 rounded-full" style={{ width: "calc(50% - 4px)", background: "var(--lpx-grad)", boxShadow: "0 6px 16px -8px rgba(99,102,241,0.6)" }} />
              {["monthly", "annual"].map((b) => (
                <button key={b} type="button" onClick={() => setBilling(b)} className="relative z-10 flex-1 h-full rounded-full text-sm font-semibold cursor-pointer flex items-center justify-center gap-1.5 border-none bg-transparent" style={{ color: billing === b ? "#fff" : "var(--text-muted)", transition: "color .3s ease" }}>
                  {b === "monthly" ? "Monthly" : "Annual"}
                  {b === "annual" && saveLabel && (
                    <span className="text-[9px] font-bold tracking-wide px-1.5 py-[1px] rounded-full" style={{ color: billing === "annual" ? "#fff" : "var(--ink-success)", background: billing === "annual" ? "rgba(255,255,255,0.22)" : "var(--success-soft)" }}>
                      {saveLabel}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-12 items-stretch">
          {plans.map((p, i) => (
            <PlanCard key={p.id} plan={p} billing={eff} index={i} onEnter={onEnter} onContact={onContact} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  { q: "What data sources does Lead27 support?", a: "Lead27 discovers and enriches business leads from Google Maps, LinkedIn, and IndiaMART, providing available contact details, company information, and business insights. Email checks cover syntax and domain MX records; phone checks cover number format." },
  { q: "How does AI Lead Scoring work?", a: "AI Lead Scoring ranks every lead by data quality, business potential, website health, and buying intent, so your team focuses on the prospects most likely to convert." },
  { q: "Does Lead27 generate SEO reports?", a: "Yes. Lead27 automatically audits each business website and generates an actionable SEO report, surfacing issues and digital growth opportunities you can pitch." },
  { q: "Can I manage and export my leads?", a: "Yes. Organise prospects in My Leads and export them to CSV, with role-based access across your team." },
];

export function Faq({ items = FAQS, kicker = "FAQ", title = "Answers Before Your First Scrape" }: { items?: { q: string; a: string }[]; kicker?: string; title?: string }) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <section className="lpx-section relative overflow-hidden">
      <div className="lpx-container" style={{ maxWidth: "calc(48rem + 48px)" }}>
        <SectionHeading kicker={kicker} title={title} />
        <div className="w-full mx-auto grid gap-3 mt-8 sm:mt-14">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="lpx-card overflow-hidden" style={{ borderRadius: 16, borderColor: isOpen ? "var(--lpx-hover-border)" : "var(--border)", boxShadow: isOpen ? "var(--lpx-card-hover-shadow)" : "var(--shadow)" }}>
                <button type="button" id={`${uid}-q${i}`} onClick={() => setOpen(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 text-left cursor-pointer bg-transparent border-none" style={{ color: "var(--text)", fontWeight: 650, fontSize: 15.5 }} aria-expanded={isOpen} aria-controls={`${uid}-a${i}`}>
                  <span>{f.q}</span>
                  <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.25, ease: EASE }} className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--lpx-pill-bg)", border: "1px solid var(--lpx-pill-border)", color: "var(--ink-primary)" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div key="content" id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                      <p className="px-4 pb-4 sm:px-6 sm:pb-5" style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.65 }}>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- footer particles ---------- */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const parent = canvas.parentElement!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    let raf = 0;
    const mouse: { x: number | null; y: number | null } = { x: null, y: null };
    const resize = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    const move = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener("resize", resize);
    parent.addEventListener("mousemove", move);
    parent.addEventListener("mouseleave", leave);
    resize();
    const N = 70;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      r: Math.random() * 1.5 + 0.5,
    }));
    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
        if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.fill();
      }
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - d / 140) * 0.25})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
        if (mouse.x !== null && mouse.y !== null) {
          const dx = pts[i].x - mouse.x, dy = pts[i].y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 200) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - d / 200) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    };
    frame();
    return () => {
      window.removeEventListener("resize", resize);
      parent.removeEventListener("mousemove", move);
      parent.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", background: "transparent" }} />;
}

/* ---------- footer ---------- */
const yearSubscribe = () => () => {};
function Year() {
  return <>{useSyncExternalStore(yearSubscribe, () => new Date().getFullYear(), () => 2026)}</>;
}


// Social profiles: replace each href with the real Lead27 profile URL.
const SOCIALS: { label: string; href: string; color: string; d: string }[] = [
  { label: "Facebook", href: "https://www.facebook.com/", color: "#1877f2", d: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" },
  { label: "Instagram", href: "https://www.instagram.com/", color: "#e4405f", d: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", color: "#0a66c2", d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" },
  { label: "X", href: "https://x.com/", color: "#ffffff", d: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z" },
  { label: "YouTube", href: "https://www.youtube.com/", color: "#ff0000", d: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" },
];

const FEATURE_CARDS = [
  { title: "Free Plan", sub: "No Credit Card Required", tag: "Free", to: "apply", d: "M12 3l2.4 5 5.6.8-4 3.9.9 5.6L12 15.6 7.1 18.3 8 12.7 4 8.8 9.6 8z" },
  { title: "Google Maps Leads", sub: "Local Businesses In Minutes", tag: "Explore", to: "/product/features", d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" },
  { title: "AI Lead Scoring", sub: "Focus On The Best Prospects", tag: "Smart", to: "/product/workflow", d: "M3 17l6-6 4 4 8-8M15 7h6v6" },
  { title: "Help Center", sub: "Answers, Guides And Contact", tag: "Support", to: "/product/faq", d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-6a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" },
] as const;

const WHY = ["Leads From Maps, LinkedIn And IndiaMART", "AI Scoring And Enrichment", "Export-Ready Lead Lists", "Team Access And Shared Workspaces"];

const PAYMENTS: { name: string; node: ReactNode }[] = [
  { name: "Mastercard", node: <svg viewBox="0 0 40 24" width="34" height="20" aria-hidden="true"><circle cx="15" cy="12" r="8" fill="#eb001b" /><circle cx="25" cy="12" r="8" fill="#f79e1b" fillOpacity=".9" /></svg> },
  { name: "Maestro", node: <svg viewBox="0 0 40 24" width="34" height="20" aria-hidden="true"><circle cx="15" cy="12" r="8" fill="#0099df" /><circle cx="25" cy="12" r="8" fill="#ed0006" fillOpacity=".85" /></svg> },
  { name: "Visa", node: <span style={{ color: "#1a1f71", fontWeight: 900, fontStyle: "italic", fontSize: 15, letterSpacing: "-.02em" }}>VISA</span> },
  { name: "American Express", node: <span style={{ background: "#2e77bc", color: "#fff", fontWeight: 900, fontSize: 8, lineHeight: 1, padding: "3px 4px", borderRadius: 3, textAlign: "center" }}>AMERICAN<br />EXPRESS</span> },
  { name: "PayPal", node: <span style={{ fontWeight: 900, fontStyle: "italic", fontSize: 13 }}><span style={{ color: "#003087" }}>Pay</span><span style={{ color: "#009cde" }}>Pal</span></span> },
  { name: "RuPay", node: <span style={{ fontWeight: 900, fontStyle: "italic", fontSize: 13, color: "#0f3b82" }}>Ru<span style={{ color: "#f37021" }}>Pay</span></span> },
  { name: "UPI", node: <span style={{ fontWeight: 900, fontStyle: "italic", fontSize: 14, color: "#5f259f" }}>UPI<span style={{ color: "#f37021" }}>›</span></span> },
];

type FootSec = { label: string; href?: string; pages: { label: string; href: string }[] };

function FootSection({ s, go, max = 8 }: { s: FootSec; go: (u: string) => void; max?: number }) {
  return (
    <div className="fx-sec">
      <h4 className="fx-head">{s.label}</h4>
      <ul className="fx-list">
        {s.pages.slice(0, max).map((p) => (
          <li key={p.href}><a href={p.href} onClick={(e) => { e.preventDefault(); go(p.href); }}>{p.label}</a></li>
        ))}
      </ul>
      {s.pages.length > max && (
        <Link className="fx-all" href={s.href ?? "/site-map"}>All {s.pages.length} Pages</Link>
      )}
    </div>
  );
}

const Ico = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Footer({ onEnter, go, menu }: { onEnter: Go; go: (url: string) => void; menu: SiteMenu }) {
  const dir = menu.directory;
  const mid = dir.slice(0, 8);
  const leftExtra = dir[8];
  const rest = dir.slice(9);
  const cols = [0, 1, 2, 3].map((i) => mid.filter((_, j) => j % 4 === i));
  const company = [...menu.legal, ...menu.more].filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i);
  const nav = (to: string) => (to === "apply" || to === "login" ? onEnter(to) : go(to));
  return (
    <footer className="fx">
      <Particles />
      <div className="fx-banner"><span>Find Better Leads In One Place</span></div>
      <div className="lpx-container fx-inner">
        <div className="fx-top">
          <div className="fx-brand">
            <div className="fx-logo">
              <span className="fx-logo-mark">L</span>
              <span className="fx-logo-name">Lead27</span>
            </div>
            <p className="fx-desc">AI-powered lead generation and prospect intelligence for modern sales teams.</p>
            <div className="fx-social">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Lead27 on ${s.label}`} title={s.label} style={{ "--brand": s.color } as React.CSSProperties}><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg></a>
              ))}
            </div>
            <div className="fx-cards">
              {FEATURE_CARDS.map((c) => (
                <button key={c.title} type="button" className="fx-card" onClick={() => nav(c.to)}>
                  <span className="fx-card-ico"><Ico d={c.d} size={18} /></span>
                  <span className="fx-card-txt"><b>{c.title}</b><small>{c.sub}</small></span>
                  <span className="fx-tag">{c.tag}</span>
                </button>
              ))}
            </div>
            <Link className="fx-mail" href="/product/contact">
              <Ico d="M4 6h16v12H4zM4 7l8 6 8-6" size={18} /> Contact The Lead27 Team
            </Link>
            {leftExtra && <div className="fx-left-extra"><FootSection s={leftExtra} go={go} /></div>}
          </div>

          <div className="fx-mid">
            {cols.map((c, i) => (
              <div key={i} className="fx-col">{c.map((s) => <FootSection key={s.label} s={s} go={go} />)}</div>
            ))}
          </div>

          <div className="fx-side">
            <h4 className="fx-head">Why Lead27</h4>
            <div className="fx-why">
              {WHY.map((w) => (
                <div key={w} className="fx-why-card"><Ico d="M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3" /> {w}</div>
              ))}
            </div>
            <div className="fx-pill"><i aria-hidden="true" /> Free Plan Available</div>
            <button type="button" className="fx-cta" onClick={() => onEnter("apply")}>Start For Free <Ico d="M7 17 17 7M8 7h9v9" size={15} /></button>
            <div className="fx-sec">
              <h4 className="fx-head">Company</h4>
              <ul className="fx-list">
                {company.map((l) => (
                  <li key={l.href}><a href={l.href} onClick={(e) => { e.preventDefault(); go(l.href); }}>{l.label}</a></li>
                ))}
                <li><a href={LOGIN_URL} onClick={(e) => { e.preventDefault(); onEnter("login"); }}>Sign In</a></li>
              </ul>
            </div>
          </div>
        </div>

        {rest.length > 0 && (
          <div className="fx-bottom-grid">
            {rest.map((s) => <FootSection key={s.label} s={s} go={go} />)}
          </div>
        )}
      </div>

      <div className="fx-bar">
        <div className="lpx-container fx-bar-in">
          <div className="fx-copy">
            © <Year /> Lead27. All Rights Reserved.
            <span className="fx-made">Made With <a href="https://mengo.si" target="_blank" rel="noopener noreferrer">mengo.si</a></span>
          </div>
          <div className="fx-pay" aria-label="Accepted payment methods">
            {PAYMENTS.map((p) => <span key={p.name} className="fx-pay-card" title={p.name} role="img" aria-label={p.name}>{p.node}</span>)}
          </div>
          <nav className="fx-legal" aria-label="Legal">
            {[["Privacy Policy", "/privacy-policy"], ["Terms Of Use", "/terms-of-use"], ["Explore All Pages", "/site-map"]].map(([l, h]) => (
              <a key={h} href={h} onClick={(e) => { e.preventDefault(); go(h); }}>{l}</a>
            ))}
            <a href={LOGIN_URL} onClick={(e) => { e.preventDefault(); onEnter("login"); }}>Sign In</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* ---------- workflow ---------- */
const STEPS = [{ title: "Define Your Search" }, { title: "Build The Bigger Picture" }, { title: "Take The Next Step" }];

function WIcon({ type }: { type: "search" | "arrow" | "radar" | "check" | "export" }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "search" ? (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </>
      ) : type === "arrow" ? (
        <path d="M5 12h14m-6-6 6 6-6 6" />
      ) : type === "radar" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <path d="m12 12 6-6" />
          <circle cx="12" cy="12" r="1" />
        </>
      ) : type === "check" ? (
        <path d="m5 12 4 4L19 6" />
      ) : (
        <>
          <path d="M12 3v12m-4-4 4 4 4-4" />
          <path d="M4 15v5h16v-5" />
        </>
      )}
    </svg>
  );
}

export function Workflow({ onContact }: { onContact: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const running = playing && inView && !reduced && !hover && !focus;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 3600);
    return () => clearInterval(t);
  }, [running, active]);
  return (
    <section className="l27-workflow" data-section="workflow" id="workflow" ref={ref} aria-labelledby="workflow-heading">
      <div className="lpx-container">
        <div className="l27-workflow-heading">
          <span className="l27-workflow-badge">
            <WIcon type="radar" />
            How It Works
          </span>
          <h2 id="workflow-heading">Search. Understand. Connect.</h2>
        </div>
        <div
          className="l27-pipeline"
          data-running={running}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocusCapture={() => setFocus(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus(false);
          }}
        >
          <div className="l27-pipeline-track" aria-hidden="true">
            <span className="l27-track-fill" style={{ transform: `scaleX(${active / 2})` }} />
            <span className="l27-track-beam" key={active} />
          </div>
          {STEPS.map((s, i) => (
            <div key={s.title} className="l27-pipeline-step" data-active={i === active} data-complete={i < active}>
              <button className="l27-pipeline-node" type="button" aria-pressed={active === i} aria-label={`Preview step ${i + 1}: ${s.title}`} onClick={() => setActive(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <i aria-hidden="true" />
              </button>
              <div className="l27-pipeline-card">
                <div className="l27-pipeline-card-copy">
                  <h3>{s.title}</h3>
                </div>
                <div className="l27-pipeline-preview" aria-label={`${s.title} sample preview`}>
                  {i === 0 && (
                    <>
                      <div className="l27-mini-source">
                        <span />
                        Google Maps <small>Sample Query</small>
                      </div>
                      <button type="button" className="l27-mini-query" onClick={() => setActive(0)}>
                        <WIcon type="search" />
                        <span>Dentists in Pune</span>
                        <span className="l27-mini-radar"><WIcon type="radar" /></span>
                      </button>
                    </>
                  )}
                  {i === 1 && (
                    <>
                      <div className="l27-mini-business">
                        <span>CC</span>
                        <div>
                          <b>Cosmodental Clinic</b>
                          <small>Sample Business Record</small>
                        </div>
                      </div>
                      <div className="l27-validation-chips" data-ready={active >= 1}>
                        <span><WIcon type="check" />Phone format checked</span>
                        <span><WIcon type="check" />Email domain checked</span>
                      </div>
                    </>
                  )}
                  {i === 2 && (
                    <>
                      <div className="l27-mini-ready">
                        <span />
                        {active === 2 ? "Ready for your next step" : "Your handoff, organised"}
                      </div>
                      <div className="l27-mini-export">
                        <WIcon type="export" />
                        My Leads / CSV Export
                        <WIcon type="arrow" />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="l27-pipeline-caption">
          <span>Sample workflow · Select a step</span>
          {!reduced && (
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
              {playing ? "Pause animation" : "Resume animation"}
            </button>
          )}
        </div>
        <div className="l27-workflow-banner">
          <div>
            <h3>Ready To Scale Your Outbound Meetings?</h3>
          </div>
          <button type="button" onClick={onContact}>
            Talk To Our Team <WIcon type="arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- product video stage ---------- */
function SIcon({ type }: { type: "bolt" | "lock" | "shield" }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {type === "bolt" ? (
        <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
      ) : type === "lock" ? (
        <>
          <rect x="5" y="10" width="14" height="11" rx="3" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </>
      ) : (
        <>
          <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
          <path d="m8 12 3 3 5-6" />
        </>
      )}
    </svg>
  );
}

export function ProductStage({ src, poster }: { src: string; poster: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(!!reduced);
  const [error, setError] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPaused(true));
    else v.pause();
  };
  return (
    <section id="product-demo" className="ls-section l27-product-stage" aria-labelledby="pipeline-stage-title">
      <div className="lpx-container">
        <div className="l27-stage-heading">
          <span className="l27-stage-badge">
            <SIcon type="bolt" />
            The Pipeline In Action
          </span>
          <h2 id="pipeline-stage-title">From Discovery To Conversation In Seconds.</h2>
        </div>
        <div className="l27-stage-wrap">
          <div className="l27-stage-glow" aria-hidden="true" />
          <div className="l27-stage-frame">
            <div className="l27-stage-browser">
              <span className="l27-window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="l27-stage-address">
                <SIcon type="lock" />
                lead27.app/pipeline/demo
              </span>
              <button type="button" className="l27-stage-live" onClick={toggle} disabled={error} aria-label={paused ? "Play workflow preview" : "Pause workflow preview"}>
                <span className={paused ? "" : "is-live"} />
                {paused ? "Play preview" : "Live preview"}
              </button>
            </div>
            <div className="l27-stage-screen">
              <video
                id="pipeline-stage-video"
                ref={ref}
                autoPlay={!reduced}
                loop
                muted
                playsInline
                disablePictureInPicture
                preload="metadata"
                poster={poster}
                aria-label="Lead27 animated discovery, enrichment and outreach workflow"
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                onError={() => setError(true)}
              >
                <source src={src} type="video/mp4" onError={() => setError(true)} />
              </video>
              {error && (
                <div className="l27-stage-error" role="status">
                  The preview could not load. Please refresh to try again.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- hero ---------- */
const SOURCES = ["Google Maps", "LinkedIn", "IndiaMART"] as const;
type Source = (typeof SOURCES)[number];
const SAMPLE: Record<Source, [string, string]> = {
  "Google Maps": ["Dr. Kunal Pawar Dental Clinic", "Cosmodental Clinic & Implant Centre"],
  LinkedIn: ["Northstar Software", "Orbit Technologies"],
  IndiaMART: ["Pune Industrial Supplies", "Western Precision Tools"],
};

type HKind = "arrow" | "search" | "check" | "bolt" | "play" | "mail" | "phone" | "globe";
function HIcon({ kind, size = 16 }: { kind: HKind; size?: number }) {
  const paths: Record<HKind, ReactNode> = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
    play: <path d="m9 5 11 7-11 7z" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    phone: <path d="M6 3h4l1 5-3 2a15 15 0 0 0 6 6l2-3 5 1v4a3 3 0 0 1-3 3A18 18 0 0 1 3 6a3 3 0 0 1 3-3Z" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[kind]}
    </svg>
  );
}

function Hero({ onEnter, onWatchDemo }: { onEnter: Go; onWatchDemo: () => void }) {
  const reduced = useReducedMotion();
  const [source, setSource] = useState<Source>("Google Maps");
  const [query, setQuery] = useState("Dentists in Pune, Maharashtra");
  const [state, setState] = useState<"idle" | "running" | "complete">("idle");
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (state !== "running") return;
    const t = setTimeout(() => setState("complete"), reduced ? 250 : 1800);
    return () => clearTimeout(t);
  }, [state, reduced]);
  const done = state === "complete";
  const names = SAMPLE[source];
  const pick = (s: Source) => {
    setSource(s);
    setSaved(false);
    setState("idle");
    setQuery(s === "Google Maps" ? "Dentists in Pune, Maharashtra" : s === "LinkedIn" ? "Software companies in Bengaluru" : "Industrial suppliers in Pune");
  };
  const gm = source === "Google Maps";
  return (
    <section className="l27-hero" data-section="home" id="home">
      <div className="lpx-container l27-hero-grid">
        <div className="l27-hero-copy">
          <div className="l27-announcement">
            <span /> Prospecting For Ambitious Sales Teams
          </div>
          <h1>
            Find Better Leads. <span>Start Better Conversations.</span>
          </h1>
          <p>Find businesses, enrich contacts, and manage outreach in one workspace.</p>
          <div className="l27-hero-actions">
            <button type="button" className="l27-primary" onClick={() => onEnter("apply")}>
              Get Started For Free <HIcon kind="arrow" />
            </button>
            <button type="button" className="l27-secondary" onClick={onWatchDemo}>
              <span className="l27-play"><HIcon kind="play" size={12} /></span> Watch The Demo
            </button>
          </div>
        </div>
        <motion.div className="l27-scene" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
          <div className="l27-scene-halo" aria-hidden="true" />
          <div className="l27-float l27-float-top">
            <span className="l27-float-icon"><HIcon kind="bolt" /></span>
            <div>
              <small>LESS RESEARCH. MORE CONTEXT.</small>
              <b>Enrichment, In One Workspace</b>
            </div>
          </div>
          <div className="l27-console">
            <header className="l27-console-header">
              <div>
                <span className="l27-console-mark"><HIcon kind="bolt" size={14} /></span>
                <b>Live Lead Enrichment</b>
              </div>
              <span className="l27-demo-tag">Interactive Demo</span>
            </header>
            <div className="l27-console-search">
              <div className="l27-source-tabs" role="group" aria-label="Choose a demo source">
                {SOURCES.map((s) => (
                  <button key={s} type="button" aria-pressed={source === s} onClick={() => pick(s)}>{s}</button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSaved(false);
                  setState("running");
                }}
              >
                <label className="l27-query">
                  <HIcon kind="search" />
                  <input aria-label="Demo business search" value={query} maxLength={120} required onChange={(e) => setQuery(e.target.value)} />
                </label>
                <button className="l27-extract" type="submit" disabled={state === "running"}>
                  <HIcon kind="bolt" size={13} />
                  {state === "running" ? "Enriching..." : "Extract & enrich"}
                </button>
              </form>
            </div>
            <div className="l27-results-bar">
              <span>COMPANY / CONTACT DETAILS</span>
              <span>2 sample records</span>
            </div>
            <div className="l27-lead-list">
              <article className="l27-lead l27-lead-complete">
                <div className="l27-lead-heading">
                  <span className="l27-company-avatar">{gm ? "KP" : "NS"}</span>
                  <div>
                    <h3>{names[0]}</h3>
                    <small>
                      {gm ? "Dental care" : "Business services"} <span aria-hidden="true">·</span> Pune, India
                    </small>
                  </div>
                  <span className="l27-verified"><HIcon kind="check" size={12} />Enriched</span>
                </div>
                <div className="l27-chips">
                  <span><HIcon kind="phone" size={12} />+91 98XX XXX XXX</span>
                  <span className="l27-chip-success"><HIcon kind="mail" size={12} />contact@example.com</span>
                  <span><span aria-hidden="true">★</span> 4.9 (140+ reviews)</span>
                  <span><HIcon kind="globe" size={12} />Active SSL</span>
                </div>
                <div className="l27-lead-bottom">
                  <span>Contact details organised</span>
                  <button type="button" onClick={() => setSaved(true)} disabled={saved}>
                    {saved ? (
                      <>
                        <HIcon kind="check" size={12} />
                        Saved in demo My Leads
                      </>
                    ) : (
                      <>
                        Save To My Leads <HIcon kind="arrow" size={12} />
                      </>
                    )}
                  </button>
                </div>
              </article>
              <article className={`l27-lead l27-lead-pending ${state === "running" ? "is-enriching" : ""}`}>
                <div className="l27-lead-heading">
                  <span className="l27-company-avatar l27-avatar-secondary">{gm ? "CC" : "OT"}</span>
                  <div>
                    <h3>{names[1]}</h3>
                    <small>
                      {source} <span aria-hidden="true">·</span> Sample company
                    </small>
                  </div>
                </div>
                <div className={`l27-enrichment-state ${done ? "is-complete" : ""}`}>
                  <span className="l27-state-dot" />
                  <span>{done ? "Contact enrichment complete" : state === "running" ? "Collecting contact details..." : "Ready for contact enrichment"}</span>
                  {done && <HIcon kind="check" size={14} />}
                </div>
                <div className="l27-record-progress" aria-hidden="true">
                  <span style={{ width: done ? "100%" : state === "running" ? "65%" : "24%" }} />
                </div>
              </article>
            </div>
            <div className="l27-console-footer">
              <span className="l27-console-status" role="status">
                {done ? "2 sample records ready" : state === "running" ? "Enriching sample records" : saved ? "Sample lead saved in demo My Leads" : "Try a search. See the workflow."}
              </span>
              <span>Sample data · No real search</span>
            </div>
          </div>
          <div className="l27-float l27-float-bottom">
            <span className="l27-float-icon l27-float-success"><HIcon kind="check" /></span>
            <div>
              <small>READY FOR YOUR NEXT STEP</small>
              <b>Business And Contact Details, Organised</b>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- sources marquee ---------- */
type Src = { name: string; logo: string; color: string; wordmark?: boolean };
const SRC_LOGOS: Src[] = [
  { name: "Google Maps", logo: "/logos/google-maps.webp", color: "#4285F4" },
  { name: "LinkedIn", logo: "/logos/linkedin.svg", color: "#0A66C2" },
  { name: "IndiaMART", logo: "/logos/indiamart.png", color: "#E32636", wordmark: true },
];

function Marquee<T>({ items, speed = 40, renderItem, gap = 16, className = "" }: { items: T[]; speed?: number; renderItem: (item: T, i: number) => ReactNode; gap?: number; className?: string }) {
  const n = items.length || 1;
  let reps = Math.max(2, Math.ceil(16 / n));
  if (reps % 2 !== 0) reps += 1;
  const all = Array.from({ length: reps }).flatMap(() => items);
  const dur = Math.max(18, ((n * 220) / Math.max(20, speed)) * (reps / 2));
  return (
    <div className={`lpx-marquee ${className}`}>
      <div className="lpx-marquee-track" style={{ gap: `${gap}px`, animationDuration: `${dur}s` }}>
        {all.map((it, i) => (
          <div key={i} className="flex-shrink-0" aria-hidden={i >= n}>
            {renderItem(it, i)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sources() {
  const { x, reduced } = useSlide();
  return (
    <section className="relative overflow-hidden" style={{ padding: "28px 0" }}>
      <div className="lpx-container">
        <motion.p
          initial={{ opacity: 0, x }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0.01 : 0.55, ease: EASE_A }}
          className="text-center font-semibold mb-4"
          style={{ color: "var(--text-muted)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", textAlign: "center", textWrap: "balance" }}
        >
          Find Leads Across These Sources
        </motion.p>
      </div>
      <Marquee
        className="mt-2"
        items={SRC_LOGOS}
        speed={50}
        gap={15}
        renderItem={(s) => (
          <div className="lpx-source" style={{ "--src": s.color } as React.CSSProperties}>
            <span className={`lpx-source-logo${s.wordmark ? " lpx-source-logo-wordmark" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.logo} alt={s.wordmark ? s.name : ""} width={s.wordmark ? 116 : 30} height={34} decoding="async" />
            </span>
            {!s.wordmark && <span className="lpx-source-name">{s.name}</span>}
          </div>
        )}
      />
    </section>
  );
}

/* ---------- features ---------- */
export const MEDIA = {
  // 2x (retina) WebP versions; originals kept alongside.
  discovery: "/images/landing/search-query@2x.webp",
  enrichment: "/images/landing/my-leads@2x.webp",
  outreach: "/images/landing/email@2x.webp",
  poster: "/images/landing/thumbnail.webp",
  video: "/videos/landing/animated%20video.mp4",
};
const FEATURES = [
  { kind: "discovery", number: "01", kicker: "DISCOVERY", title: "Find Your Ideal Customers.", description: "Turn an industry and location into a focused prospect list.", points: ["Google Maps, LinkedIn & IndiaMART", "Background workers handle the search"], cta: "Start Finding Leads", alt: "Lead27 business search and source selection" },
  { kind: "enrichment", number: "02", kicker: "ENRICHMENT", title: "Know More Before You Reach Out.", description: "Bring contact details and business context into one view.", points: ["Email syntax, domain & phone format checks", "Websites, reviews & social profiles"], cta: "See Enrichment In Action", alt: "Lead27 My Leads contact list" },
  { kind: "outreach", number: "03", kicker: "OUTREACH", title: "Start The Next Conversation.", description: "Prepare personalized emails and follow-ups in a shared workspace.", points: ["Personalized drafts & email threads", "My Leads organisation & CSV export"], cta: "Create Your Workspace", alt: "Lead27 email conversations and reply workspace" },
] as const;

export function FeatureList({ onEnter, onDemo }: { onEnter: Go; onDemo: () => void }) {
  return (
    <>
      <section className="ls-section" data-section="features" id="features">
        <div className="lpx-container">
          <div className="ls-section-heading">
            <span className="ls-eyebrow">ONE WORKSPACE. EVERY NEXT STEP.</span>
            <h2>Everything Your Next Opportunity Needs.</h2>
          </div>
          {FEATURES.map((f, i) => (
            <article key={f.kind} className={`ls-feature fa-feature ${i % 2 ? "ls-feature-reverse" : ""}`}>
              <div className="ls-feature-copy">
                <span className="ls-eyebrow">{f.kicker}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
                <ul>
                  {f.points.map((p) => (
                    <li key={p}>
                      <span className="fa-bullet-check">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <button className="ls-text-link" onClick={() => (f.kind === "enrichment" ? onDemo() : onEnter("apply"))}>
                  {f.cta}{" "}
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                {f.kind !== "enrichment" && <p style={{ marginTop: 8, fontSize: 12 }}>Create a free account to get started.</p>}
              </div>
              <div className={`ls-media-stage ls-stage-${f.kind}`}>
                <span className="ls-flat-backdrop" aria-hidden="true" />
                <div className={`ls-media ls-media-${f.kind}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={MEDIA[f.kind]} alt={f.alt} loading="lazy" decoding="async" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Showcase({ onEnter, onContact }: { onEnter: Go; onContact: () => void }) {
  const toDemo = () =>
    document.getElementById("product-demo")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  return (
    <>
      <Hero onEnter={onEnter} onWatchDemo={toDemo} />
      <div className="ls-sources">
        <Sources />
      </div>
      <ProductStage src={MEDIA.video} poster={MEDIA.poster} />
      <FeatureList onEnter={onEnter} onDemo={toDemo} />
      <Workflow onContact={onContact} />
    </>
  );
}

/* ---------- contact form ---------- */
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [err, setErr] = useState("");
  const form = useValidatedForm("access", "lc", { name: "", email: "", phone: "", country: DEFAULT_COUNTRY, company: "", message: "" });
  const { errors, field } = form;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.check()) return;
    const fd = new FormData(e.currentTarget);
    const v = clean("access", form.values);
    const body = {
      name: v.name,
      email: v.email,
      phone: `${findCountry(v.country)?.dial ?? ""}${v.phone}`,
      phone_country: v.country,
      company: v.company,
      message: v.message,
      website: String(fd.get("website") || ""),
    };
    setStatus("sending");
    setErr("");
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 15000);
    try {
      const r = await fetch(`${API_BASE}/public/support/access-request`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctrl.signal });
      if (!r.ok) {
        let msg = `Couldn't send your request (HTTP ${r.status})`;
        try {
          const j = await r.json();
          if (typeof j.detail === "string") msg = j.detail;
        } catch {}
        throw new Error(msg);
      }
      setStatus("sent");
    } catch (ex) {
      setErr(ctrl.signal.aborted ? "We could not confirm your submission. Please try again." : (ex as Error).message || "Something went wrong. Please try again.");
      setStatus("error");
    } finally {
      clearTimeout(t);
    }
  }
  if (status === "sent")
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="grid gap-3 p-6 rounded-2xl place-items-center text-center" style={{ border: "1px solid var(--border)", background: "var(--surface)", minHeight: 240 }}>
        <div className="flex items-center justify-center" style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--success-soft)", color: "var(--success)" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div style={{ fontWeight: 700, fontSize: 19, color: "var(--text)" }}>Request Received</div>
        <div style={{ color: "var(--text-muted)", fontSize: 14, maxWidth: 320 }}>Thanks! Your request is in. Our team will reach out shortly.</div>
      </motion.div>
    );
  return (
    <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.18, duration: 0.5, ease: EASE }} onSubmit={submit} noValidate className="grid gap-3 p-6 rounded-2xl min-w-0" style={{ border: "1px solid var(--border)", background: "var(--surface)" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="lc-name" className="mb-1 block text-sm font-medium">Full Name *</label>
          <input {...field("name")} className="lpx-input w-full" autoComplete="name" maxLength={60} placeholder="Your name" />
          <FieldError id="lc-name" error={errors.name} />
        </div>
        <div className="min-w-0">
          <label htmlFor="lc-email" className="mb-1 block text-sm font-medium">Work Email *</label>
          <input {...field("email")} className="lpx-input w-full" type="email" autoComplete="email" maxLength={254} placeholder="name@company.com" />
          <FieldError id="lc-email" error={errors.email} />
        </div>
      </div>
      <PhoneField form={form} idPrefix="lc" inputClass="lpx-input w-full" panelStyle={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }} />
      <div className="min-w-0">
        <label htmlFor="lc-company" className="mb-1 block text-sm font-medium">Company</label>
        <input {...field("company")} className="lpx-input w-full" autoComplete="organization" maxLength={120} placeholder="Company name" />
        <FieldError id="lc-company" error={errors.company} />
      </div>
      <div className="min-w-0">
        <label htmlFor="lc-message" className="mb-1 block text-sm font-medium">Message</label>
        <textarea {...field("message")} className="lpx-input w-full resize-y" rows={3} maxLength={2000} placeholder="What kind of leads do you want Lead27 to find?" style={{ minHeight: 92 }} />
        <FieldError id="lc-message" error={errors.message} />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <button type="submit" disabled={status === "sending"} className="lpx-btn lpx-btn-primary w-full" style={status === "sending" ? { opacity: 0.75, cursor: "wait" } : undefined}>
        <span className="relative z-10 inline-flex items-center gap-2">
          {status === "sending" ? "Sending..." : (
            <>
              Contact Our Team <ArrowRight />
            </>
          )}
        </span>
      </button>
      {status === "error" && (
        <div role="alert" style={{ color: "var(--danger)", fontSize: 13, textAlign: "center" }}>{err}</div>
      )}
    </motion.form>
  );
}

export function ContactSection() {
  return (
        <section className="lpx-section relative overflow-hidden" data-section="contact" id="contact">
          <div className="lpx-container">
            <div className="lpx-card relative overflow-hidden" style={{ padding: "clamp(28px, 4vw, 56px)", background: "var(--lpx-grad-soft)" }}>
              <div className="lpx-orb" aria-hidden="true" style={{ width: 360, height: 360, top: "-30%", right: "-6%", background: "radial-gradient(circle, var(--lpx-orb-2), transparent 70%)" }} />
              <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
                <div className="ls-contact-copy">
                  <motion.span className="lpx-eyebrow" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, ease: EASE }}>Get Started</motion.span>
                  <motion.h2 initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06, duration: 0.5, ease: EASE }} className="font-extrabold leading-[1.05] tracking-[-0.04em] mt-5" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", color: "var(--text)" }}>
                    Build Your Prospecting Engine With <span className="lpx-grad-text">Lead27</span>
                  </motion.h2>
                  <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.13, duration: 0.4, ease: EASE }} className="mt-4" style={{ color: "var(--text-muted)", fontSize: 17, lineHeight: 1.65 }}>
                    Tell us what your team sells, where you prospect, and how many leads you need each month.
                  </motion.p>
                  <div className="flex flex-wrap gap-2.5 mt-6">
                    {["Guided onboarding", "Role-based setup", "API access"].map((t) => (
                      <span key={t} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium" style={{ border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-muted)" }}>
                        <CheckPoly size={14} sw="2.6" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
  );
}

/* ---------- page ---------- */

export type ShellApi = { onEnter: Go; go: (url: string) => void; contact: () => void };
export function LandingShell({ menu, page = "home", children }: { menu: SiteMenu; page?: string; children: (api: ShellApi) => ReactNode }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState(page);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const onEnter: Go = useCallback((to) => {
    window.location.assign(to === "login" ? LOGIN_URL : SIGNUP_URL);
  }, []);

  useEffect(() => {
    const f = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 40);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll("[data-section]");
    const io = new IntersectionObserver(
      (entries) => {
        let best: string | null = null, ratio = 0;
        for (const e of entries)
          if (e.isIntersecting && e.intersectionRatio > ratio) {
            ratio = e.intersectionRatio;
            best = e.target.getAttribute("data-section");
          }
        if (best) setActive(best);
      },
      { threshold: [0.15, 0.35, 0.55], rootMargin: "-80px 0px -35% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    setTimeout(() => {
      if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }, []);

  const go = useCallback(
    (url: string) => {
      const id = url.startsWith("/#") ? url.slice(2) : null;
      if (id && document.querySelector(`[data-section="${id}"]`)) scrollTo(id);
      else if (url.startsWith("/")) router.push(url);
      else window.location.assign(url);
    },
    [scrollTo, router],
  );

  const contact = () => {
    if (document.querySelector('[data-section="contact"]')) scrollTo("contact");
    else router.push("/product/contact");
  };

  return (
    <div className="lpx ls-page relative">
      <LandingHeader menu={menu} theme={theme} toggleTheme={toggleTheme} active={active} scrolled={scrolled} progress={progress} go={go} onHome={() => (page === "home" ? scrollTo("home") : router.push("/"))} onLogin={() => onEnter("login")} onCta={() => onEnter("apply")} />

      <div className="relative">{children({ onEnter, go, contact })}</div>

      <Footer onEnter={onEnter} go={go} menu={menu} />

      {/* Scroll up/down toggle is global: see ScrollToggle in app/layout.tsx. */}
    </div>
  );
}

export default function Landing({ menu }: { menu: SiteMenu }) {
  return (
    <LandingShell menu={menu}>
      {({ onEnter, contact }) => (
        <>
          <Showcase onEnter={onEnter} onContact={contact} />
          <div data-section="pricing" id="pricing">
            <Pricing onEnter={onEnter} onContact={contact} />
          </div>
          <div data-section="faq" id="faq">
            <Faq />
          </div>
          <ContactSection />
        </>
      )}
    </LandingShell>
  );
}

/** The home-page footer, reused on every other page so the footer is identical site-wide. */
export function SiteFooter({ menu }: { menu: SiteMenu }) {
  const router = useRouter();
  const onEnter: Go = useCallback((to) => {
    window.location.assign(to === "login" ? LOGIN_URL : SIGNUP_URL);
  }, []);
  const go = useCallback((url: string) => (url.startsWith("/") ? router.push(url) : window.location.assign(url)), [router]);
  return (
    <div className="lpx ls-page relative">
      <Footer onEnter={onEnter} go={go} menu={menu} />
    </div>
  );
}
