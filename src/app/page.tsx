import type { Metadata } from "next";
import "./landing.css";
import "./landing-header.css";
import Landing from "@/components/landing/Landing";
import { buildSiteMenu } from "@/content/menu";
import { BrandIntro } from "@/components/intro/BrandIntro";

export const metadata: Metadata = {
  title: { absolute: "Lead27 | Find better leads" },
  description: "Lead27 helps teams find, understand, and reach the right prospects.",
  alternates: { canonical: "/" },
  openGraph: { title: "Lead27 - Prospect Intelligence Platform", description: "Find, understand, and reach the right prospects with Lead27." },
};

export default function Home() {
  return (
    <>
      <Landing menu={buildSiteMenu()} />
      <BrandIntro />
    </>
  );
}
