"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { verifiedAwards } from "@/content/recognition";
import "./home-awards.css";

/* Awards strip directly under the home hero. Content comes only from src/content/recognition.ts:
   verified awards show with year and proof link; until there are any, an honest empty state with the
   recognition categories Lead27 is working towards (none awarded) is shown. */

function Tilt({ children, className, style }: { children: React.ReactNode; className?: string; style?: CSSProperties }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 10}deg`);
    el.current.style.setProperty("--rx", `${-y * 10}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { el.current?.style.setProperty("--rx", "0deg"); el.current?.style.setProperty("--ry", "0deg"); };
  return <div ref={el} className={className} style={style} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

type Card = { big: string; title: string; issuer: string; text?: string; ribbon: string; url?: string; sample: boolean };

/* DEMO CONTENT: shown only while verifiedAwards is empty, so the section can be reviewed. These are placeholders, not
   real awards. They show in development only (production hides them unless NEXT_PUBLIC_SHOW_DEMO_AWARDS=1); adding a real verified award replaces them. */
const SHOW_DEMO = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_DEMO_AWARDS === "1"; // never in a production build unless explicitly switched on
const SAMPLE: Card[] = [
  { big: "4.8 / 5", title: "Top Rated Lead Platform", issuer: "Placeholder Issuer A", text: "Sample award. Replace it with your real rating and the platform that issued it.", ribbon: "Winner · 2026", sample: true },
  { big: "Top 10", title: "Best Lead Generation Tool", issuer: "Placeholder Issuer B", ribbon: "Leader · 2026", sample: true },
  { big: "98% CSAT", title: "Customer Choice Award", issuer: "Placeholder Issuer C", ribbon: "Top Rated · 2026", sample: true },
];

/* Counts the number up once when it scrolls into view (skipped for reduced motion). */
function CountUp({ text }: { text: string }) {
  const m = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/.exec(text);
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    const mm = /^(\D*?)(\d+(?:\.\d+)?)(.*)$/.exec(text);
    if (!el || !mm || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), target = parseFloat(mm[2]);
      const step = (t: number) => { const p = Math.min(1, (t - t0) / 1100); setV(target * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  if (!m) return <span>{text}</span>;
  const dec = m[2].includes(".") ? m[2].split(".")[1].length : 0;
  return <span ref={ref}>{m[1]}{(v ?? parseFloat(m[2])).toFixed(dec)}{m[3]}</span>;
}

const Stars = ({ score }: { score: number }) => (
  <span className="ha-stars" role="img" aria-label={`${score} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--f": Math.max(0, Math.min(1, score - i)), "--d": i } as CSSProperties} />)}
  </span>
);

const Star = () => <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" /></svg>;

export function HomeAwards() {
  const real: Card[] = verifiedAwards.map((a) => ({ big: a.platform, title: a.title, issuer: a.category, text: a.description, ribbon: a.year ? `Winner · ${a.year}` : "Verified", url: a.verifyUrl, sample: false }));
  const cards = real.length ? real : SHOW_DEMO ? SAMPLE : [];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  // Only start rotating once the section is on screen, so a visitor always meets the first award first.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !seen || cards.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % cards.length), 5500);
    return () => window.clearInterval(t);
  }, [paused, seen, cards.length]);
  const year = useSyncExternalStore(() => () => {}, () => new Date().getFullYear(), () => null);
  const main = cards[active % Math.max(1, cards.length)];
  if (!main) return null;
  const rest = cards.map((c, i) => ({ c, i })).filter((x) => x.i !== active % cards.length);
  const score = /^(\d(?:\.\d)?) \/ 5$/.exec(main.big);
  const n = cards.length;
  return (
    <section className="ha" id="awards" aria-labelledby="ha-h" data-section="awards">
      <div className="lpx-container ha-split">
        <div className="ha-copy">
          <span className="lpx-eyebrow">Awards &amp; Recognition</span>
          <h2 id="ha-h">Recognised for <span className="lpx-grad-text">excellence</span></h2>
          <p>Independent honours for how teams plan, run and report on their work with Lead27. Every award shows its issuer, year and a link to check it.</p>
          <span className="ha-count"><i aria-hidden="true" />{n} Industry {n === 1 ? "Honour" : "Honours"}{year ? ` · ${year}` : ""}</span>
          <div><Link className="lpx-btn lpx-btn-primary" href="/recognition">Explore All Recognition <span aria-hidden="true">→</span></Link></div>
        </div>

        <div ref={stageRef} className="ha-stage" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <span className="ha-spark ha-spark-1" aria-hidden="true" /><span className="ha-spark ha-spark-2" aria-hidden="true" /><span className="ha-spark ha-spark-3" aria-hidden="true" /><span className="ha-spark ha-spark-4" aria-hidden="true" />
          <Tilt key={active} className="ha-feature" style={{ "--i": 0 } as CSSProperties}>
            <span className="ha-spot" aria-hidden="true" />
            <span className="ha-ribbon">{main.ribbon}</span>
            <span className="ha-medal ha-medal-lg" aria-hidden="true"><Star /><i className="ha-ring" /></span>
            <p className="ha-big"><CountUp text={main.big} /></p>
            {score && <Stars score={parseFloat(score[1])} />}
            <h3>{main.title}</h3>
            <p className="ha-plat">{main.issuer}</p>
            {main.text && <p className="ha-sub">{main.text}</p>}
            {main.url ? <a className="lpx-btn lpx-btn-ghost ha-inspect" href={main.url} target="_blank" rel="noopener noreferrer">Inspect Award</a> : <span className="lpx-btn lpx-btn-ghost ha-inspect" aria-disabled="true">Inspect Award</span>}
            <span className="ha-dots" aria-hidden="true">{cards.map((_, i) => <i key={i} data-on={i === active % cards.length} />)}</span>
          </Tilt>
          <div className="ha-side">
            {rest.slice(0, 2).map(({ c, i }, k) => (
              <Tilt key={i} className="ha-mini" style={{ "--i": k + 1 } as CSSProperties}>
                <span className="ha-ribbon ha-ribbon-sm">{c.ribbon}</span>
                <p className="ha-big ha-big-sm">{c.big}</p>
                <h3>{c.title}</h3>
                <p className="ha-plat">{c.issuer}</p>
                <button type="button" className="ha-link" onClick={() => setActive(i)} aria-label={`Show ${c.title} in the featured card`}>View award <span aria-hidden="true">→</span></button>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
      {!real.length && <p className="ha-demo">Demo content: placeholder awards for design review only.</p>}
    </section>
  );
}
