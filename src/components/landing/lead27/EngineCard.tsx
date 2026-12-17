import "./engine-card.css";

/* One lead record changing as it moves through the four engine stages: raw listing, enrichment, AI scoring, organised in My Leads.
   Driven by the current stage only. Skeleton text, no real business and no figures. The checks named are the ones the site describes. */
const TITLES = ["Raw listing", "Enrichment", "AI scoring", "My Leads"];
const FIELDS = [
  ["Phone", "Number format checked"],
  ["Email", "Syntax and MX checked"],
  ["Website", "Website found"],
  ["Social", "Profiles linked"],
];
const SCORES = [["Data quality", 84], ["Business potential", 66], ["Website health", 76], ["Buying intent", 58]] as const;

export function EngineCard({ stage }: { stage: number }) {
  return (
    <div className="ec" data-stage={stage} role="img" aria-label={`Illustration: a lead record at the ${TITLES[stage]} stage`}>
      <div className="ec-win">
        <div className="ec-bar"><i /><i /><i /><span key={stage}>{TITLES[stage]}</span></div>
        <div className="ec-rec">
          <div className="ec-head">
            <span className="ec-av" />
            <span className="ec-ln"><i /><i /></span>
            <em>{stage === 0 ? "Listing" : stage === 3 ? "Ranked" : "Enriching"}</em>
          </div>
          <ul className="ec-fields">
            {FIELDS.map(([k, v], i) => (
              <li key={k} data-on={stage >= 1} style={{ ["--i" as string]: i }}>
                <b>{k}</b>
                <span className="ec-empty">—</span>
                <span className="ec-val"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>{v}</span>
              </li>
            ))}
          </ul>
          <div className="ec-scores" data-on={stage >= 2}>
            {SCORES.map(([k, w], i) => (
              <span key={k} className="ec-score" style={{ ["--w" as string]: `${w}%`, ["--i" as string]: i }}><em>{k}</em><i /></span>
            ))}
          </div>
        </div>
        <div className="ec-list" data-on={stage >= 3}>
          <div className="ec-list-h"><b>My Leads</b><span>Export CSV</span></div>
          <i className="ec-row ec-row-top" /><i className="ec-row" /><i className="ec-row" />
        </div>
      </div>
    </div>
  );
}
