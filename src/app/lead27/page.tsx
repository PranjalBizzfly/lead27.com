import type { Metadata } from "next";
import "../landing.css";
import "../landing-header.css";
import "./lead27.css";
import "./lead27-3d.css";
import { buildSiteMenu } from "@/content/menu";
import { Lead27Page } from "@/components/landing/lead27/Lead27Page";

export const metadata: Metadata = {
  title: { absolute: "Lead27 | Lead Generation & Prospect Intelligence" },
  description: "Discover businesses from Google Maps, LinkedIn and IndiaMART, enrich and score them with AI, and manage every lead in one workspace.",
  alternates: { canonical: "/lead27" },
  openGraph: { title: "Lead27 | Lead Generation & Prospect Intelligence", description: "Discover, enrich, organize and manage leads in one workspace.", url: "/lead27" },
};

export default function Page() {
  return <Lead27Page menu={buildSiteMenu()} />;
}
