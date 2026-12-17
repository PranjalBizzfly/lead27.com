import type { Metadata } from "next";
import "../landing.css";
import "../landing-header.css";
import "../product-pages.css";
import "./site-map.css";
import { PageFaq } from "@/components/PageFaq";
import { buildSiteMenu } from "@/content/menu";
import { publicPath } from "@/content/urls";
import { SiteDirectory } from "@/components/landing/SiteDirectory";

export const metadata: Metadata = {
  title: { absolute: "Explore All Pages | Lead27" },
  description: "Every page on the site in one place. Filter by section or search by name.",
  alternates: { canonical: publicPath("/site-map") },
};

export default function Page() {
  return <SiteDirectory menu={buildSiteMenu()} faq={<PageFaq path="/site-map" />} />;
}
