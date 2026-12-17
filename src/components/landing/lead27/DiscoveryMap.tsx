import "./discovery-map.css";

/* Lead discovery map: an abstract city street map (not a real place) where a radar sweep runs and business pins drop in.
   Driven only by the phase of the demo. Illustrative: no real businesses, counts or locations are shown. */
export type DiscoveryPhase = "idle" | "zoom" | "scan" | "done";

const PINS: [number, number][] = [
  [248, 214], [322, 180], [376, 262], [292, 318], [214, 292], [352, 352], [418, 214], [262, 150], [330, 244], [236, 372], [400, 318], [178, 224], [450, 288], [304, 402],
];

export function DiscoveryMap({ phase, source }: { phase: DiscoveryPhase; source: string }) {
  return (
    <div className="dm" data-phase={phase} role="img" aria-label={`Illustration of a map being searched on ${source}; business pins appear as the search runs`}>
      <svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMid slice" className="dm-svg">
        <defs>
          <linearGradient id="dm-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--cyan,#22d3ee)" /></linearGradient>
        </defs>
        <g className="dm-world">
          {/* water + park blocks */}
          <path className="dm-water" d="M-20 430C90 380 170 470 290 440S470 380 640 430V560H-20Z" />
          <rect className="dm-park" x="86" y="86" width="96" height="68" rx="14" />
          <rect className="dm-park" x="426" y="352" width="84" height="60" rx="14" />
          {/* streets */}
          <g className="dm-streets">
            {[60, 140, 220, 300, 380, 460, 540].map((x) => <path key={`v${x}`} d={`M${x} -10V560`} />)}
            {[50, 120, 190, 260, 330, 400].map((y) => <path key={`h${y}`} d={`M-10 ${y}H610`} />)}
            <path className="dm-avenue" d="M-10 470L610 70" /><path className="dm-avenue" d="M100 -10L520 540" />
          </g>
          {/* pins */}
          {PINS.map(([x, y], i) => (
            <g key={i} className="dm-pin" transform={`translate(${x} ${y})`} style={{ ["--i" as string]: i }}>
              <circle className="dm-ripple" r="6" />
              <path d="M0 0C-9-12-12-22 0-30c12 8 9 18 0 30Z" fill="url(#dm-g)" />
              <circle cy="-20" r="4" fill="#fff" />
            </g>
          ))}
        </g>
        <circle className="dm-lock" cx="300" cy="260" r="64" />
        <path className="dm-cross" d="M300 176v32M300 312v32M216 260h32M352 260h32" />
      </svg>
      <i className="dm-sweep" />
      <span className="dm-tag">Illustrative map</span>
    </div>
  );
}
