import Link from "next/link";
import { Logo } from "./Header";
import { site } from "@/content/site";
import { NewsletterForm } from "./Forms";
import { corporateNav } from "@/content/corporate";
import { CopyrightYear } from "./CopyrightYear";

const cols = [
  { title: "Conference", links: [["About", "/about"], ["The Conference", "/the-conference"], ["Venue", "/venue"], ["Registration", "/registration"], ["Conference Editions", "/conference-editions"], ["Press & Media", "/press-and-media"]] },
  { title: "Themes", links: [["Performance vs. Possibility", "/performance-vs-possibility"], ["Transformation vs. Capacity", "/transformation-vs-capacity"], ["Human vs. Machine", "/human-vs-machine"], ["Conference Themes & Leadership Topics", "/conference-themes-and-leadership-topics"], ["Perspectives", "/perspectives"]] },
  { title: "Explore", links: [["Speakers", "/speakers"], ["Sessions & Presentations", "/sessions-and-presentations"], ["Workshops & Program", "/workshops-and-program"], ["Networking & Community", "/networking-and-community"], ["Partners & Sponsors", "/partners-and-sponsors"], ["Gallery & Archives", "/gallery-and-archives"], ["Blog & Leadership Insights", "/blog-and-leadership-insights"], ["Resources & Conference Guides", "/resources-and-conference-guides"]] },
  { title: "Help", links: [["Frequently Asked Questions", "/frequently-asked-questions"], ["Contact", "/contact"], ["Site Map", "/site-map"], ["Accessibility", "/accessibility"], ["Imprint", "/imprint"], ["Privacy Policy", "/privacy-policy"], ["Terms of Use", "/terms-of-use"]] },
];

// Each link appears once in the footer: corporate groups skip pages already listed above.
const seen = new Set(cols.flatMap((c) => c.links.map(([, h]) => h)));
const corporateGroups = corporateNav.map((g) => ({ label: g.label, children: g.children.filter((c) => !seen.has(c.href) && seen.add(c.href)) }));

export function Footer() {
  return (
    <footer className="bg-ink text-paper/80">
      <div className="mx-auto max-w-[1564px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-4 font-display text-2xl font-bold text-paper">{site.tagline}</p>
            <p className="mt-3 max-w-sm text-sm">An international leadership conference. Get official announcements in your inbox.</p>
            <div className="mt-6 max-w-sm"><NewsletterForm dark /></div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">{c.title}</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {c.links.map(([l, h]) => (
                    <li key={h}><Link href={h} className="hover:text-paper">{l}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-paper/15 pt-10 text-[13px]">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {corporateGroups.map((g) => (
              <div key={g.label}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">{g.label}</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {g.children.map((c) => (
                    <li key={c.href}><Link href={c.href} className="hover:text-paper">{c.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 pt-6 text-xs sm:flex-row sm:justify-between">
          <p>© <CopyrightYear /> LEAD27. All rights reserved.</p>
          <p>Official reference: <a className="underline hover:text-paper" href={site.officialReference} rel="noopener" target="_blank">lead-27.com</a></p>
        </div>
      </div>
    </footer>
  );
}
