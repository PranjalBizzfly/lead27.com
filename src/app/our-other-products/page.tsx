import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { TypedText } from "@/components/TypedText";
import { PageFaq } from "@/components/PageFaq";

export const metadata: Metadata = {
  title: "Our Other Products",
  description: "Other software we build.",
  alternates: { canonical: "/company/our-other-products" },
};

// The product list is drawn into the placeholder by Master Dashboard's md.js (loaded in app/layout.tsx).
export default function OurOtherProductsPage() {
  return (
    <>
    <section className="relative py-10 sm:py-14 md:py-20">
      <Container>
        <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-4xl md:text-5xl"><TypedText text="Our Other Products" /></h1>
        <p className="mt-3 text-muted">Other software we build.</p>
        <div data-md="products" className="mt-8" />
      </Container>
    </section>
    <PageFaq path="/company/our-other-products" />
    </>
  );
}
