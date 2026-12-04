import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { MdLegalFromUrl } from "@/components/md/MdLegal";

export const metadata: Metadata = { title: "Legal", robots: { index: false } };

// Extra legal pages that exist only in Master Dashboard (listed in its Site content), drawn in the browser.
export default function MdLegalPage() {
  return (
    <section className="relative py-10 sm:py-14 md:py-20">
      <Container>
        <Suspense fallback={null}>
          <MdLegalFromUrl />
        </Suspense>
      </Container>
    </section>
  );
}
