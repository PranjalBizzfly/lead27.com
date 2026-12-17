import type { ReactNode } from "react";
import "./contact-section.css";

/* Contact page: visual side (left) + the existing contact form (right, passed in as children so it is never duplicated).
   Stacks with the visual first on mobile. Everything on the left is static copy and CSS animation; no claims about
   response times, offices or phone numbers are made. */

const POINTS = [
  { t: "Product and demos", d: "Questions about Lead27, or a walkthrough with the team." },
  { t: "Plans and pricing", d: "Which plan fits, and how offers and billing work." },
  { t: "Partnerships and press", d: "Collaborations, media and anything else you want to raise." },
];

const Ico = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

function Illustration() {
  // Four ways people reach Lead27, connected to the Lead27 mark in the middle.
  const sats = [
    { x: 70, y: 70, d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", k: 0 },
    { x: 330, y: 60, d: "M4 4h16v16H4zM4 4l8 9 8-9", k: 1 },
    { x: 60, y: 250, d: "M3 5h18v14H3zM3 10h18M8 3v4M16 3v4", k: 2 },
    { x: 340, y: 240, d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8", k: 3 },
  ];
  return (
    <svg className="cs-art" viewBox="0 0 400 320" role="img" aria-label="Illustration: messages, email, demo bookings and team conversations connecting to Lead27">
      <defs>
        <linearGradient id="cs-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-blue)" /><stop offset=".55" stopColor="var(--brand-indigo)" /><stop offset="1" stopColor="var(--brand-teal)" />
        </linearGradient>
      </defs>
      <g className="cs-lines" fill="none" stroke="url(#cs-g)" strokeWidth="1.6" strokeLinecap="round">
        {sats.map((s) => <path key={s.k} d={`M200 160 Q${(200 + s.x) / 2 + (s.k % 2 ? 18 : -18)} ${(160 + s.y) / 2} ${s.x} ${s.y}`} />)}
      </g>
      <g className="cs-rings" fill="none" stroke="url(#cs-g)">
        <circle cx="200" cy="160" r="46" /><circle cx="200" cy="160" r="46" className="cs-ring2" />
      </g>
      <g>
        <circle cx="200" cy="160" r="40" fill="url(#cs-g)" />
        <text x="200" y="173" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff" fontFamily="inherit">L</text>
      </g>
      {sats.map((s) => (
        <g key={s.k} transform={`translate(${s.x} ${s.y})`}>
          <g className="cs-sat" style={{ animationDelay: `${-s.k * 1.3}s` }}>
            <circle r="28" className="cs-sat-bg" />
            <g transform="translate(-11 -11)" className="cs-sat-ico"><Ico d={s.d} /></g>
          </g>
        </g>
      ))}
      <g className="cs-dots">{[0, 1, 2, 3, 4].map((i) => <circle key={i} r="3" fill="var(--brand-teal)" style={{ offsetPath: `path("M200 160 L${sats[i % 4].x} ${sats[i % 4].y}")`, animationDelay: `${-i * 0.9}s` }} />)}</g>
    </svg>
  );
}

export function ContactSection({ children }: { children: ReactNode }) {
  return (
    <div className="cs">
      <aside className="cs-visual" aria-label="Get in touch with Lead27">
        <span className="cs-orb cs-orb-a" aria-hidden="true" /><span className="cs-orb cs-orb-b" aria-hidden="true" />
        <p className="cs-eyebrow"><i aria-hidden="true" />Get in touch</p>
        <h2 className="cs-title">Let&apos;s start a <span>conversation</span></h2>
        <p className="cs-lead">Tell the Lead27 team what you are looking for, whether that is a demo, a question about plans, or a way to work together. A real person reads every message.</p>
        <Illustration />
        <ul className="cs-points">
          {POINTS.map((p, i) => (
            <li key={p.t} style={{ "--i": i } as React.CSSProperties}><i aria-hidden="true" /><div><b>{p.t}</b><span>{p.d}</span></div></li>
          ))}
        </ul>
      </aside>
      <div id="contact-form" className="cs-card">
        <h3 className="cs-card-title">Send us a message</h3>
        <p className="cs-card-sub">Fields marked * are required.</p>
        {children}
      </div>
    </div>
  );
}
