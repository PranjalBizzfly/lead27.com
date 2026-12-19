"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { recognitionPlatforms, verifiedAwards, type Recognition } from "@/content/recognition";
import "./home-awards.css";

/* Awards & Recognition band on the home page. Everything comes from src/content/recognition.ts:
   a platform is only marked "Verified" when it is in verifiedAwards (with its exact title, year and proof link).
   Every other platform is shown as "Tracked": somewhere Lead27 may be reviewed, never as an award. */

function Tilt({ children, className, style }: { children: React.ReactNode; className?: string; style?: CSSProperties }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 8}deg`);
    el.current.style.setProperty("--rx", `${-y * 8}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { el.current?.style.setProperty("--rx", "0deg"); el.current?.style.setProperty("--ry", "0deg"); };
  return <div ref={el} className={className} style={style} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

const Check = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.8" /></svg>;
const Shield = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>;
const Chev = ({ left }: { left?: boolean }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={left ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>;

const ribbonOf = (a: Recognition) => (a.status === "verified" ? (a.year ? `Verified · ${a.year}` : "Verified") : "Tracked");

export function HomeAwards() {
  const cards: Recognition[] = [...verifiedAwards, ...recognitionPlatforms];
  const n = cards.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  // Only start rotating once the section is on screen, so a visitor always meets the first card first.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !seen || n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), 5500);
    return () => window.clearInterval(t);
  }, [paused, seen, n]);
  if (!n) return null;
  const step = (d: number) => setActive((a) => (a + d + n) % n);
  const main = cards[active];
  const side = [1, 2].map((d) => ({ c: cards[(active + d) % n], i: (active + d) % n })).filter((x) => x.i !== active);
  const verified = verifiedAwards.length;
  const pad = (v: number) => String(v).padStart(2, "0");
  return (
    <section className="ha" id="awards" aria-labelledby="ha-h" data-section="awards">
      <div className="lpx-container ha-split">
        <div className="ha-copy">
          <span className="lpx-eyebrow">Awards &amp; Recognition</span>
          <h2 id="ha-h">Recognised for <span className="lpx-grad-text">excellence</span></h2>
          <p>See the awards, reviews and standards we are measured against, and where Lead27 stands on each, in plain view.</p>
          <span className="ha-trust"><Shield />Only owner verified recognition is shown as awarded</span>
          <span className="ha-count"><Check />{verified} verified · {recognitionPlatforms.length} platforms tracked</span>
          <div><Link className="lpx-btn lpx-btn-dark ha-explore" href="/company/recognition">Explore All Recognition <span aria-hidden="true">→</span></Link></div>
        </div>

        <div ref={stageRef} className="ha-stage" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <Tilt key={main.id} className="ha-feature">
            <span className="ha-spot" aria-hidden="true" />
            <span className="ha-ribbon" data-state={main.status}>{ribbonOf(main)}</span>
            <span className="ha-medal ha-medal-lg" aria-hidden="true"><b>{main.mark}</b><i className="ha-ring" /></span>
            <p className="ha-cat">{main.category}</p>
            <p className="ha-big">{main.platform}</p>
            <h3>{main.title}</h3>
            <p className="ha-sub">{main.description}</p>
            <Link className="ha-inspect" href="/company/recognition">View Recognition <span aria-hidden="true">→</span></Link>
          </Tilt>
          <div className="ha-side">
            {side.map(({ c, i }) => (
              <Tilt key={c.id} className="ha-mini">
                <span className="ha-ribbon ha-ribbon-sm" data-state={c.status}>{ribbonOf(c)}</span>
                <span className="ha-medal ha-medal-sm" aria-hidden="true"><b>{c.mark}</b></span>
                <h3>{c.platform}</h3>
                <p className="ha-plat">{c.title}</p>
                <button type="button" className="ha-pick" onClick={() => setActive(i)} aria-label={`Show ${c.platform} in the featured card`} />
              </Tilt>
            ))}
          </div>
          <div className="ha-ctrl" role="group" aria-label="Browse recognition">
            <button type="button" onClick={() => step(-1)} aria-label="Previous"><Chev left /></button>
            <span className="ha-dots" aria-hidden="true">{cards.map((c, i) => <i key={c.id} data-on={i === active} />)}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next"><Chev /></button>
            <span className="ha-num" aria-live="polite"><b>{pad(active + 1)}</b> / {pad(n)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
