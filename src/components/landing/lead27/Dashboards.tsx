/* Live (vector) recreations of three real Lead27 screens: Search, My Leads and Outreach.
   Layout, labels and controls follow the product screenshots; the sample rows are generic placeholders
   (no real business names, contact details or figures). Everything scales with its container, so text stays crisp. */

import "./dashboards.css";

const I = ({ d, s = 1 }: { d: string; s?: number }) => (
  <svg width={`${s}em`} height={`${s}em`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const PATH = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  layers: "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  monitor: "M3 5h18v12H3zM8 21h8M12 17v4",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  chev: "m6 9 6 6 6-6",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  filter: "M4 6h16M7 12h10M10 18h4",
  dots: "M12 5h.01M12 12h.01M12 19h.01",
  eyeoff: "M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.7M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.7 9.7 0 0 0 4-.9",
  left: "M15 18l-6-6 6-6",
  right: "M9 18l6-6-6-6",
  export: "M12 3v12M7 10l5 5 5-5M5 21h14",
};

export function DashSearch() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Lead27 New search screen: choose a source, type a search such as dentists in Pune, pick where it runs and run it">
      <div className="l3d l3d-search" aria-hidden="true">
        <div className="l3d-row l3d-between">
          <div>
            <b className="l3d-h">New search</b>
            <small className="l3d-sub">Local businesses with address, phone and website</small>
          </div>
          <div className="l3d-seg l3d-seg-src">
            <span className="is-on"><i style={{ background: "#3b78ff" }} /><I d={PATH.pin} /> Google Maps</span>
            <span><i style={{ background: "#f97316" }} /><I d={PATH.globe} /> LinkedIn</span>
            <span><i style={{ background: "#10b981" }} /><I d={PATH.layers} /> IndiaMART</span>
          </div>
        </div>
        <div className="l3d-bar">
          <I d={PATH.search} s={1.2} />
          <span>Try “dentists in Pune”</span>
          <em className="l3d-btn"><I d={PATH.search} /> Run search</em>
        </div>
        <p className="l3d-hint">Press <kbd>/</kbd> to jump here · <kbd>Enter</kbd> to queue · spends 1 query</p>
        <div className="l3d-row l3d-wrapchips">
          <span className="l3d-cap">Examples</span>
          <span className="l3d-chip">dentists in Pune</span>
          <span className="l3d-chip">interior designers in Mumbai</span>
          <span className="l3d-chip">gyms in Bangalore</span>
        </div>
        <span className="l3d-cap l3d-mt">Where should this run?</span>
        <div className="l3d-seg l3d-seg-run">
          <span className="is-on"><I d={PATH.server} /> Worker PC</span>
          <span><I d={PATH.monitor} /> This browser</span>
        </div>
        <p className="l3d-note">Queued for your worker machines. Nothing needs to stay open here.</p>
        <div className="l3d-two">
          <div className="l3d-opt"><span className="l3d-optico"><I d={PATH.target} s={1.1} /></span><span><b>Deep coverage</b><small>Sweep the whole city</small></span><I d={PATH.chev} /></div>
          <div className="l3d-opt"><span className="l3d-optico"><I d={PATH.send} s={1.1} /></span><span><b>Automatic outreach</b><small>Email these leads when done</small></span><I d={PATH.chev} /></div>
        </div>
        <span className="l3d-cap l3d-mt">Run a recent search again</span>
        <div className="l3d-recent">
          <div><b>IT companies in Pune</b><small><i style={{ background: "#f97316" }} /> LinkedIn</small></div>
          <div><b>Dentists in Pune</b><small><i style={{ background: "#3b78ff" }} /> Google Maps</small></div>
          <div><b>Gyms in Pune</b><small><i style={{ background: "#3b78ff" }} /> Google Maps</small></div>
        </div>
      </div>
    </div>
  );
}

const ROWS = [
  { co: "Smile Dental Clinic", ad: "Shop No. 1, Main Road, Pune", mail: "hello@example.com", ph: "+91 98••• •••••", more: "+1 more", chips: ["Hours", "Rating", "Youtube", "Facebook"], cat: "Dental clinic", web: true, seo: "76", tone: "o", en: true },
  { co: "City Dental Care", ad: "4th floor, City Center, Pune", mail: "care@example.com", ph: "+91 97••• •••••", chips: ["Hours", "Rating", "Youtube", "Facebook"], cat: "Dental clinic", web: true, seo: "85", tone: "g", en: true },
  { co: "Family Dentist Studio", ad: "3rd floor, Plaza, Pune", mail: "info@example.com", ph: "+91 92••• •••••", more: "+2 more", chips: ["Hours", "Rating", "Youtube"], cat: "Dental clinic", web: true, seo: "80", tone: "g", en: true },
  { co: "Fresh Smiles Dental", ad: "Parmar Park Road, Pune", ph: "+91 98••• •••••", chips: ["Hours", "Rating", "Review_count"], cat: "Dental clinic", web: true, seo: "66", tone: "o", en: true },
];

export function DashLeads() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Lead27 My Leads dashboard: a searchable table of leads with contacts, category, website, score, SEO, status and enrichment columns">
      <div className="l3d l3d-leads" aria-hidden="true">
        <span className="l3d-tab">My leads</span>
        <div className="l3d-panel">
          <div className="l3d-tool">
            <span className="l3d-input"><I d={PATH.search} /> Search company, location…</span>
            <span className="l3d-pill">Search by: <b>All columns</b> <I d={PATH.chev} /></span>
            <span className="l3d-pill"><I d={PATH.filter} /> Filters</span>
            <span className="l3d-grow" />
            <span className="l3d-pill"><I d={PATH.export} /> Export</span>
            <span className="l3d-pill">Select columns</span>
          </div>
          <div className="l3d-th">
            <span>#</span><span>Company</span><span>Contacts</span><span>Category</span><span>Website</span><span>Score</span><span>SEO</span><span>Status</span><span>Enriched</span>
          </div>
          {ROWS.map((r, i) => (
            <div key={r.co} className="l3d-tr">
              <span className="l3d-n">00{i + 1}</span>
              <span className="l3d-co"><b>{r.co}</b><small>{r.ad}</small></span>
              <span className="l3d-ct">
                {r.mail && <small><I d={PATH.mail} /> {r.mail}</small>}
                <small><I d={PATH.phone} /> {r.ph}</small>
                {r.more && <small className="l3d-more">{r.more}</small>}
                <span className="l3d-chips">{r.chips.map((c) => <em key={c}>{c}</em>)}</span>
              </span>
              <span>{r.cat}</span>
              <span className="l3d-link"><I d={PATH.globe} /> Visit</span>
              <span className="l3d-dash">—</span>
              <span><em className={`l3d-score l3d-score-${r.tone}`}>{r.seo}</em></span>
              <span><em className="l3d-status">• new</em></span>
              <span><em className="l3d-yes">• Yes</em></span>
            </div>
          ))}
          <div className="l3d-foot">
            <span>Records per page <b>25</b></span>
            <span className="l3d-pager"><em>Previous</em><em className="is-on">1</em><em>2</em><em>3</em><em>Next</em></span>
          </div>
        </div>
      </div>
    </div>
  );
}

const THREADS = [
  ["Northside Dental", "5d ago", "Yes, tell me your services?"],
  ["Harbour Fitness", "1 month ago", "Helpful, needed"],
  ["Greenleaf Interiors", "1 month ago", "Ok"],
  ["Summit Realty", "1 month ago", "Thanks for the invitation"],
];

export function DashOutreach() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Lead27 Outreach inbox: replies from leads on the left, the selected email thread and a reply box on the right">
      <div className="l3d l3d-mail" aria-hidden="true">
        <div className="l3d-list">
          {THREADS.map(([n, t, p], i) => (
            <div key={n} className={`l3d-thread${i === 0 ? " is-on" : ""}`}>
              <span className="l3d-trow"><span><i className="l3d-chk" />{n}</span><small>{t}</small><span className="l3d-eye"><I d={PATH.eyeoff} /></span></span>
              <b>Re: Helping {n.split(" ")[0]} rank higher on Google</b>
              <small>{p}</small>
              <em className="l3d-read">Needs a read</em>
            </div>
          ))}
        </div>
        <div className="l3d-detail">
          <div className="l3d-dh">
            <div><b className="l3d-h">Northside Dental</b><small className="l3d-sub">Re: Helping Northside rank higher on Google</small></div>
            <span className="l3d-nav"><I d={PATH.left} /><I d={PATH.right} /></span>
          </div>
          <em className="l3d-read">• Needs a read</em>
          <div className="l3d-meta">
            <span><small>From</small> Alex Morgan &lt;alex@example.com&gt;</span>
            <span><small>Received</small> Today, 14:19</span>
          </div>
          <div className="l3d-meta">
            <span><small>Match</small> <em className="l3d-ok">Confirmed</em></span>
            <span><small>Lead</small> <em className="l3d-chip">qualified</em></span>
            <span><small>Answered</small> <em className="l3d-warn">Not yet</em></span>
          </div>
          <div className="l3d-info">We couldn’t tell either way — worth a human look. The sequence stopped pending your read.</div>
          <div className="l3d-msg">
            <b>You · Gmail / Workspace <small>Outreach email</small></b>
            <p><b>Helping Northside rank higher on Google</b></p>
            <p>Hi there, boost your rankings. Get more traffic. Grow your business.</p>
          </div>
          <div className="l3d-reply">
            <b>Your reply</b>
            <span className="l3d-ta">Write your reply…</span>
            <span className="l3d-row l3d-between"><span className="l3d-pill">Label <b>Needs a read</b></span><em className="l3d-btn l3d-btn-soft"><I d={PATH.send} /> Send reply</em></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Dash({ kind }: { kind: "search" | "leads" | "outreach" }) {
  return kind === "search" ? <DashSearch /> : kind === "leads" ? <DashLeads /> : <DashOutreach />;
}
