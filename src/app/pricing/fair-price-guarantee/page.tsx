import type { Metadata } from "next";
import "../../landing.css";
import "../../landing-header.css";
import "../../product-pages.css";
import "./fair-price.css";
import { PageFaq } from "@/components/PageFaq";
import { buildSiteMenu } from "@/content/menu";
import { FairPricePage } from "@/components/landing/FairPrice";

const title = "Fair Pricing | Lead27";
const description = "Lead27 country-based pricing: how discounts by country work, who is eligible, how to apply, and a searchable discount table for every country.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pricing/fair-price-guarantee" },
  openGraph: { title, description, url: "/pricing/fair-price-guarantee" },
};

export default function Page() {
  return <FairPricePage menu={buildSiteMenu()} faq={<PageFaq path="/pricing/fair-price-guarantee" />} />;
}
