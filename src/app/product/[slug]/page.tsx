import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../landing.css";
import "../../landing-header.css";
import "../../product-pages.css";
import { PageFaq } from "@/components/PageFaq";
import { buildSiteMenu } from "@/content/menu";
import { ProductPage } from "@/components/landing/ProductPages";
import { PRODUCT_PAGES, type ProductSlug } from "@/content/product-pages";

const isSlug = (s: string): s is ProductSlug => s in PRODUCT_PAGES;

export function generateStaticParams() {
  return Object.keys(PRODUCT_PAGES).map((slug) => ({ slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isSlug(slug)) return {};
  const p = PRODUCT_PAGES[slug];
  return {
    title: { absolute: `${p.title} | Lead27` },
    description: p.description,
    alternates: { canonical: `/product/${slug}` },
    openGraph: { title: `${p.title} | Lead27`, description: p.description, url: `/product/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  return <ProductPage slug={slug} menu={buildSiteMenu()} faq={slug === "faq" ? undefined : <PageFaq path={`/product/${slug}`} />} />;
}
