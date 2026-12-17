import Link from "next/link";
import { Check } from "@/components/ui";
import { LegalBar } from "@/components/LegalBar";
import { categories, pagesInCategory } from "@/content/pages";
import type { PageDef } from "@/content/types";
import { publicPath } from "@/content/urls";
import { toTitleCase } from "@/lib/text";
import "./legal.css";

/* Legal pages (privacy, terms, imprint, accessibility…): a sticky "On this page" bar, each section of the page as a card,
   and the other legal pages as related cards. It lays out the text the page already has; it adds no legal wording of its own. */
const anchor = (h: string) => "lg-" + h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function LegalBody({ p }: { p: PageDef }) {
  const related = pagesInCategory(p.category).filter((x) => x.path !== p.path && x.path !== categories[p.category].hub).slice(0, 4);
  const items = [...p.sections.map((s, i) => ({ id: anchor(s.heading) + "-" + i, label: toTitleCase(s.heading) })), ...(related.length ? [{ id: "lg-related", label: "Related" }] : [])];
  return (
    <div className="lg">
      {items.length > 1 && <LegalBar items={items} />}
      <div className="lg-grid">
        {p.sections.map((s, i) => (
          <section key={s.heading + i} id={anchor(s.heading) + "-" + i} className="lg-card" style={{ scrollMarginTop: 150 }}>
            <span className="lg-n">{String(i + 1).padStart(2, "0")}</span>
            <h2>{toTitleCase(s.heading)}</h2>
            {s.body.map((b, k) => <p key={k}>{b}</p>)}
            {s.bullets && (
              <ul>{s.bullets.map((b) => <li key={b}><Check className="h-4 w-4" /><span>{b}</span></li>)}</ul>
            )}
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section id="lg-related" className="lg-related" style={{ scrollMarginTop: 150 }}>
          <h2 className="lg-h">Related Pages</h2>
          <ul>
            {related.map((r) => (
              <li key={r.path}>
                <Link href={publicPath(r.path)}>
                  <small>{categories[r.category].label}</small>
                  <b>{toTitleCase(r.title)}</b>
                  <span>Explore <i aria-hidden="true">→</i></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="lg-ask">
        <div><b>Questions about this page?</b><span>The Lead27 team can help.</span></div>
        <Link href={publicPath("/contact")}>Ask A Question</Link>
      </div>
    </div>
  );
}
