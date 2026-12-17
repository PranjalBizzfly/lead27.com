import { Faq } from "@/components/landing/Landing";
import { faqsFor } from "@/content/page-faqs";

/** Page-specific FAQ in the home page's FAQ design, placed at the end of a page just before the footer.
 *  Wrapped in `.lpx` so the landing theme tokens (light/dark) apply on inner pages. */
export function PageFaq({ path, title = "Questions About This Page" }: { path: string; title?: string }) {
  const items = faqsFor(path);
  if (!items?.length) return null;
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="lpx ls-page page-faq" data-page-faq style={{ minHeight: 0 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Faq items={items} kicker="FAQ" title={title} />
    </div>
  );
}
