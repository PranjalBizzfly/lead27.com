import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import "./recognition.css";
import { verifiedAwards, recognitionPlatforms, recognitionThemes } from "@/content/recognition";
import { AwardBadge, Medallion } from "@/components/recognition/AwardBadge";
import { RecognitionSection } from "@/components/recognition/RecognitionSection";

export const metadata: Metadata = {
  title: "Recognition",
  description: "Awards and recognition for Lead27. Verified awards are published here once received, along with the review platforms where Lead27 may be reviewed.",
  alternates: { canonical: "/recognition" },
};

/** Line icons per theme (24px, stroke). */
const THEME_ICONS: Record<string, string> = {
  "Industry Awards": "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.9 7 22l5-3 5 3-1.5-8.1",
  "Best Service Provider": "M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z",
  "Best Lead Generation Company": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  "B2B Service Excellence": "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  "Customer Choice Awards": "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",
  "Industry Rankings": "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "Software & Platform Review Recognition": "M4 4h16v12H4zM8 20h8M12 16v4M8 10l2.5 2.5L16 7",
};

const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

export default function RecognitionPage() {
  const hasVerified = verifiedAwards.length > 0;
  return (
    <div className="rc-page">
      <section className="rc-hero" aria-labelledby="rc-hero-h">
        <div className="rc-hero-light" aria-hidden="true" />
        <div className="rc-hero-grid" aria-hidden="true" />
        <div className="rc-wrap rc-hero-in">
          <div className="rc-hero-medal">
            <div className="rc-float">
              <Medallion tone="gold" size={176}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" /></svg>
              </Medallion>
              <span className="rc-sweep" aria-hidden="true" />
            </div>
            <span className="rc-hero-plinth" aria-hidden="true" />
          </div>
          <p className="rc-eyebrow rc-eyebrow-center"><span aria-hidden="true" />Awards &amp; Recognition<span aria-hidden="true" /></p>
          <h1 id="rc-hero-h">Recognised For <em>Excellence</em></h1>
          <p className="rc-lede">
            Lead27 is building its track record. We never claim awards we have not earned: every verified award or rating
            will be published on this page with a link to its public source.
          </p>
          <div className="rc-hero-actions">
            <a className="rc-btn rc-btn-primary" href="#featured">View Verified Awards</a>
            <a className="rc-btn rc-btn-ghost" href="#platforms">Explore Review Platforms</a>
          </div>
          <ul className="rc-principles" aria-label="Our recognition principles">
            <li>Verified Sources Only</li>
            <li>No Invented Ratings</li>
            <li>Public Proof Links</li>
          </ul>
        </div>
      </section>

      <RecognitionSection id="featured" eyebrow="Featured" title="Featured Recognition" intro="Awards appear here only after they are issued and can be checked on the issuing platform.">
        {hasVerified ? (
          <div className="rc-grid rc-stagger">{verifiedAwards.map((a, i) => <div key={a.id} style={idx(i)}><AwardBadge item={a} /></div>)}</div>
        ) : (
          <div className="rc-empty rc-stagger">
            <div className="rc-slots" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rc-slot" style={idx(i)}>
                  <span className="rc-slot-ring" />
                  <span className="rc-slot-shimmer" />
                </div>
              ))}
            </div>
            <div className="rc-empty-copy" style={idx(3)}>
              <h3>Verified Awards Will Appear Here</h3>
              <p>These places are reserved for recognition Lead27 earns. Each award will be shown with its year and a link to verify it.</p>
            </div>
          </div>
        )}
      </RecognitionSection>

      <RecognitionSection id="themes" tone="alt" eyebrow="Working Towards" title="Recognition Categories" intro="The kinds of recognition Lead27 is working towards. None of these have been awarded.">
        <div className="rc-themes rc-stagger">
          {recognitionThemes.map((t, i) => (
            <article key={t.title} className="rc-theme" style={idx(i)}>
              <div className="rc-theme-top">
                <span className="rc-theme-ico"><Icon d={THEME_ICONS[t.title] ?? THEME_ICONS["Industry Awards"]} /></span>
                <span className="rc-pill rc-pill-pot"><i aria-hidden="true" />Not Yet Awarded</span>
              </div>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <p className="rc-theme-plat"><span>Relevant Platforms</span>{t.platforms.join(" · ")}</p>
            </article>
          ))}
        </div>
      </RecognitionSection>

      <RecognitionSection id="platforms" eyebrow="Customer Ratings" title="Customer Ratings & Review Platforms" intro="Public platforms where customers may review Lead27 in future. No ratings are shown because none have been verified.">
        <ul className="rc-platforms rc-stagger">
          {recognitionPlatforms.map((p, i) => (
            <li key={p.id} style={idx(i)}>
              <span className="rc-mono" aria-hidden="true">{p.mark}</span>
              <span className="rc-platforms-txt"><b>{p.platform}</b><small>{p.category}</small></span>
              <span className="rc-rating" aria-label="No rating yet">No Rating Yet</span>
              {p.verifyUrl && (
                <a className="rc-plat-link" href={p.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.platform} (opens in a new tab)`}>
                  <Icon d="M7 17 17 7M8 7h9v9" size={16} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </RecognitionSection>

      <RecognitionSection id="gallery" tone="alt" eyebrow="Gallery" title="Award Gallery" intro="Badge cards for each platform. Potential platforms are not awards and carry no rating.">
        <div className="rc-grid rc-stagger">
          {[...verifiedAwards, ...recognitionPlatforms].map((a, i) => <div key={a.id} className="rc-grid-cell" style={idx(i)}><AwardBadge item={a} /></div>)}
        </div>
      </RecognitionSection>

      <section className="rc-cta-wrap" aria-labelledby="rc-cta-h">
        <div className="rc-wrap">
          <div className="rc-cta">
            <h2 id="rc-cta-h">Using Lead27?</h2>
            <p>Honest feedback helps us improve. Tell us how Lead27 works for your team.</p>
            <Link className="rc-btn rc-btn-primary" href="/product/contact">Share Your Feedback</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
