import "./variants.css";

export type Variant = "story" | "tension" | "chapters" | "agenda" | "flow" | "index" | "platform" | "support" | "reading";

/* Hero art, one distinct animated SVG per presentation. Pure illustration: no figures, names or claims. */
export function HeroArt({ variant }: { variant: Variant }) {
  const g = (id: string) => (
    <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="480" y2="320"><stop offset="0" stopColor="var(--brand-blue)" /><stop offset=".55" stopColor="var(--brand-indigo)" /><stop offset="1" stopColor="var(--brand-teal)" /></linearGradient></defs>
  );
  return (
    <div className={`vh vh-${variant}`} aria-hidden="true">
      {variant === "story" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          <path className="vh-draw" d="M30 270C110 270 90 180 170 180S230 110 300 110 380 50 450 50" fill="none" stroke="url(#hg)" strokeWidth="5" strokeLinecap="round" />
          {[[30, 270], [170, 180], [300, 110], [450, 50]].map(([x, y], i) => <g key={i} className="vh-pop" style={{ animationDelay: `${0.5 + i * 0.55}s` }}><circle cx={x} cy={y} r="14" fill="var(--color-surface)" stroke="url(#hg)" strokeWidth="4" /><circle cx={x} cy={y} r="5" fill="var(--brand-indigo)" /></g>)}
        </svg>
      )}
      {variant === "tension" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          <path d="M240 120v150M190 270h100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".35" />
          <g className="vh-sway"><path d="M70 120h340" stroke="url(#hg)" strokeWidth="8" strokeLinecap="round" /><circle cx="70" cy="120" r="16" fill="var(--brand-blue)" /><circle cx="410" cy="120" r="16" fill="var(--brand-teal)" /><path d="M70 136v70M410 136v70" stroke="currentColor" strokeWidth="2" opacity=".35" /><rect x="30" y="206" width="80" height="12" rx="6" fill="var(--brand-blue)" opacity=".8" /><rect x="370" y="206" width="80" height="12" rx="6" fill="var(--brand-teal)" opacity=".8" /></g>
          <circle cx="240" cy="120" r="12" fill="var(--color-surface)" stroke="var(--brand-indigo)" strokeWidth="5" />
        </svg>
      )}
      {variant === "chapters" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(40 ${40 + k * 90})`}>
              <text x="0" y="30" className="vh-num">{`0${k + 1}`}</text>
              {[0, 1, 2].map((l) => <rect key={l} className="vh-line" x="80" y={4 + l * 18} height="8" rx="4" width={[300, 360, 220][l]} fill={l === 0 ? "url(#hg)" : "currentColor"} opacity={l === 0 ? 1 : 0.22} style={{ animationDelay: `${k * 0.5 + l * 0.18}s` }} />)}
            </g>
          ))}
        </svg>
      )}
      {variant === "agenda" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          {[0, 1, 2, 3].map((k) => (
            <g key={k} className="vh-row" style={{ animationDelay: `${k * 0.25}s` }}>
              <rect x="30" y={30 + k * 66} width="420" height="50" rx="14" fill="var(--color-surface)" stroke="var(--color-line)" strokeWidth="2" />
              <circle cx="62" cy={55 + k * 66} r="12" fill="url(#hg)" opacity={k === 1 ? 1 : 0.45} />
              <rect x="92" y={48 + k * 66} width={[180, 230, 150, 200][k]} height="10" rx="5" fill="currentColor" opacity=".28" />
              <path d={`M418 ${52 + k * 66}l8 8 8-8`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".5" />
            </g>
          ))}
        </svg>
      )}
      {variant === "flow" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          <path id="hp" d="M50 160H430" stroke="var(--color-line)" strokeWidth="4" strokeLinecap="round" />
          <path className="vh-draw" d="M50 160H430" stroke="url(#hg)" strokeWidth="4" strokeLinecap="round" fill="none" />
          {[50, 145, 240, 335, 430].map((x, i) => <g key={x} className="vh-pop" style={{ animationDelay: `${0.3 + i * 0.35}s` }}><circle cx={x} cy={160} r="22" fill="var(--color-surface)" stroke="url(#hg)" strokeWidth="4" /><text x={x} y="166" textAnchor="middle" className="vh-num-s">{i + 1}</text></g>)}
          <circle className="vh-packet" r="7" cy="160" fill="var(--brand-teal)" />
        </svg>
      )}
      {variant === "platform" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          {[[80, 70], [400, 70], [80, 250], [400, 250], [240, 40], [240, 280]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M240 160L${x} ${y}`} stroke="url(#hg)" strokeWidth="2.5" strokeLinecap="round" opacity=".5" />
              <circle className="vh-hop" r="5" fill="var(--brand-teal)" style={{ ["--hx" as string]: `${x - 240}px`, ["--hy" as string]: `${y - 160}px`, animationDelay: `${i * 0.55}s`, transformOrigin: "240px 160px" }} cx="240" cy="160" />
              <g className="vh-pop" style={{ animationDelay: `${0.2 + i * 0.15}s` }}><rect x={x - 26} y={y - 20} width="52" height="40" rx="12" fill="var(--color-surface)" stroke="url(#hg)" strokeWidth="3" /><rect x={x - 14} y={y - 4} width="28" height="6" rx="3" fill="currentColor" opacity=".25" /></g>
            </g>
          ))}
          <g className="vh-pop"><circle cx="240" cy="160" r="34" fill="url(#hg)" /><text x="240" y="172" textAnchor="middle" className="vh-core">L</text></g>
        </svg>
      )}
      {variant === "support" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          {[{ x: 40, w: 250, y: 40, a: 0, own: false }, { x: 190, w: 250, y: 120, a: 0.9, own: true }, { x: 40, w: 200, y: 200, a: 1.8, own: false }].map((b, i) => (
            <g key={i} className="vh-bub" style={{ animationDelay: `${b.a}s` }}>
              <rect x={b.x} y={b.y} width={b.w} height="64" rx="22" fill={b.own ? "url(#hg)" : "var(--color-surface)"} stroke={b.own ? "none" : "var(--color-line)"} strokeWidth="2" />
              <rect x={b.x + 22} y={b.y + 20} width={b.w - 90} height="9" rx="4.5" fill={b.own ? "#fff" : "currentColor"} opacity={b.own ? 0.85 : 0.25} />
              <rect x={b.x + 22} y={b.y + 38} width={b.w - 140} height="9" rx="4.5" fill={b.own ? "#fff" : "currentColor"} opacity={b.own ? 0.55 : 0.18} />
            </g>
          ))}
          <g className="vh-bub" style={{ animationDelay: "2.7s" }}>{[0, 1, 2].map((d) => <circle key={d} className="vh-dot" cx={80 + d * 18} cy="296" r="5" fill="var(--brand-indigo)" style={{ animationDelay: `${d * 0.18}s` }} />)}</g>
        </svg>
      )}
      {variant === "reading" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          <rect x="110" y="20" width="260" height="280" rx="18" fill="var(--color-surface)" stroke="var(--color-line)" strokeWidth="2" />
          <rect x="140" y="52" width="130" height="14" rx="7" fill="url(#hg)" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x="140" y={88 + i * 22} width={i % 4 === 3 ? 120 : 200} height="8" rx="4" fill="currentColor" opacity=".2" />)}
          <rect className="vh-read" x="132" y="84" width="216" height="16" rx="6" fill="var(--brand-indigo)" opacity=".14" />
        </svg>
      )}
      {variant === "index" && (
        <svg viewBox="0 0 480 320">{g("hg")}
          {Array.from({ length: 20 }, (_, i) => <rect key={i} className="vh-tile" x={34 + (i % 5) * 86} y={26 + Math.floor(i / 5) * 72} width="72" height="58" rx="14" fill={i % 7 === 3 ? "url(#hg)" : "var(--brand-indigo)"} style={{ animationDelay: `${(i % 5) * 0.12 + Math.floor(i / 5) * 0.2}s` }} />)}
        </svg>
      )}
    </div>
  );
}
