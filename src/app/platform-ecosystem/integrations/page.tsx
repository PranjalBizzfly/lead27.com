import type { Metadata } from "next";
import { Container, Breadcrumbs } from "@/components/ui";
import { IntegrationsDirectory } from "@/components/IntegrationsDirectory";
import { DIRECTORY } from "@/content/integrations-directory";
import { publicPath } from "@/content/urls";
import { site } from "@/content/site";
import { PageFaq } from "@/components/PageFaq";
import { IntegrationsFlow } from "@/components/variants/Variants";

const PATH = publicPath("/platform-ecosystem/integrations");
const title = "Lead27 Integrations";
const description = `Browse ${DIRECTORY.length} Lead27 sources, run modes, checks, exports and API connections, including Google Maps, LinkedIn, IndiaMART, CSV export and organisation API keys.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PATH },
  openGraph: { title, description, url: PATH, type: "website" },
};

const strip = [
  { title: "Request an integration", text: "Tell the Lead27 team what you need connected.", href: "/product/contact", icon: "chat" },
  { title: "Build on the API", text: "Organisation API keys and the API overview.", href: publicPath("/platform-ecosystem/api"), icon: "code" },
  { title: "See what the product does", text: "Every Lead27 feature in one place.", href: "/product/features", icon: "grid" },
  { title: "Learn more", text: "Documentation and guides.", href: publicPath("/platform-ecosystem/documentation"), icon: "book" },
];

export default function IntegrationsPage() {
  const abs = (p: string) => site.url + p;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Integrations", item: abs(PATH) },
      ] },
      { "@type": "CollectionPage", name: title, description, url: abs(PATH), mainEntity: {
        "@type": "ItemList", numberOfItems: DIRECTORY.length,
        itemListElement: DIRECTORY.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: abs(publicPath(d.href)) })),
      } },
    ],
  };
  return (
    <main className="py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\u003c") }} />
      <Container>
        <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Integrations", href: PATH }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink sm:text-5xl">Lead27 Integrations</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {DIRECTORY.length} sources, run modes, checks, exports and API connections that Lead27 describes today. No third-party destination
          integrations, such as CRM or messaging tools, are confirmed yet; CSV export and organisation API keys are the ways to take leads into your own tools.
        </p>
        <div className="mt-10"><IntegrationsFlow inputs={DIRECTORY.filter((d) => d.kind === "Data source" || d.kind === "Run mode").map((d) => d.name)} core={DIRECTORY.filter((d) => d.kind === "Built in").map((d) => d.name)} outputs={DIRECTORY.filter((d) => d.kind === "Export" || d.kind === "API").map((d) => d.name)} /></div>
        <div className="mt-8"><IntegrationsDirectory strip={strip} /></div>
      </Container>
      <PageFaq path="/platform-ecosystem/integrations" />
    </main>
  );
}
