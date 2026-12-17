import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-ink py-32 text-paper">
      <Container>
        <p className="text-xs uppercase tracking-[0.22em] text-brass-light">404</p>
        <h1 className="mt-4 font-display text-5xl">This Page Could Not Be Found.</h1>
        <p className="mt-4 text-paper/70">The link may be outdated. Try the site map or return home.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="rounded-full bg-brass px-6 py-3 text-ink">Home</Link>
          <Link href="/company/site-map" className="rounded-full border border-paper/30 px-6 py-3">Site Map</Link>
        </div>
      </Container>
    </section>
  );
}
