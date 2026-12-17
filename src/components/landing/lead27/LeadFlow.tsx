import "./lead-flow.css";

/* Lead27's own hero animation: three real sources feed leads into one pipeline (Discover, Enrich, Score, Organise).
   Pure CSS, no WebGL and no data: cards are skeletons, so no business, figure or result is claimed. */
const LANES = [
  { name: "Google Maps", logo: "/logos/google-maps.webp", d: "0s", s: 0.82 },
  { name: "LinkedIn", logo: "/logos/linkedin.svg", d: "-3.6s", s: 0.64 },
  { name: "IndiaMART", logo: "/logos/indiamart.png", d: "-7.2s", s: 0.74 },
];
const STAGES = ["Discover", "Enrich", "Score", "Organise"];

export function LeadFlow({ className = "" }: { className?: string }) {
  return (
    <div className={`lf ${className}`} aria-hidden="true">
      <div className="lf-head"><i className="lf-live" />Lead pipeline<small>Illustration</small></div>
      <div className="lf-stages">{STAGES.map((s, i) => <span key={s}><b>{i + 1}</b>{s}</span>)}</div>
      <div className="lf-lanes">
        <i className="lf-scan" />
        {LANES.map((l) => (
          <div className="lf-lane" key={l.name} style={{ ["--d" as string]: l.d, ["--s" as string]: l.s }}>
            <span className="lf-src">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.logo} alt="" width={18} height={18} />
              {l.name}
            </span>
            <div className="lf-track">
              <div className="lf-card">
                <span className="lf-av" />
                <span className="lf-ln"><i /><i /></span>
                <span className="lf-chips"><em>Email ✓</em><em>Phone ✓</em></span>
                <span className="lf-score"><i /></span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="lf-end">
        <b>My Leads</b>
        <span>{LANES.map((l) => <i key={l.name} style={{ ["--d" as string]: l.d }} />)}</span>
        <small>Organised for your team · CSV export</small>
      </div>
    </div>
  );
}

/** Soft expanding rings for the closing call to action. */
export function LeadRipples() {
  return <div className="lf-ripples" aria-hidden="true"><i /><i /><i /><i /></div>;
}
