import { NextResponse, type NextRequest } from "next/server";
import { pages } from "@/content/pages";
import { PRODUCT_PAGES } from "@/content/product-pages";
import { internalPath, publicPath } from "@/content/urls";

// Only the 300 approved routes exist. Unknown paths get a real HTTP 404 (Cache Components
// streams the page shell, so calling notFound() inside the page alone would answer 200).
const valid = new Set(["/lead27", "/recognition", "/our-other-products", "/legal", "/pricing/fair-price-guarantee", ...pages.map((p) => p.path), ...Object.keys(PRODUCT_PAGES).map((s) => `/product/${s}`)]);

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (["/integrations", "/apps", "/apps-directory"].includes(path)) return NextResponse.redirect(new URL(publicPath("/platform-ecosystem/integrations") + req.nextUrl.search, req.url), 308);
  // /pricing is the short public address of the pricing page (served in place, so #pricing-offers survives).
  if (path === "/pricing") return NextResponse.rewrite(new URL("/product/pricing" + req.nextUrl.search, req.url));
  // Header-style URL: serve the page behind it.
  const internal = internalPath(path);
  if (internal) return NextResponse.rewrite(new URL(internal + req.nextUrl.search, req.url));
  if (valid.has(path)) {
    // Old address of a page that now lives under its header section.
    const pub = publicPath(path);
    return pub === path ? NextResponse.next() : NextResponse.redirect(new URL(pub + req.nextUrl.search, req.url), 308);
  }
  return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
}

export const config = {
  // Skip Next internals, API routes, metadata routes and static files.
  matcher: ["/((?!_next/|api/|sitemap\\.xml|robots\\.txt|favicon\\.ico|.*\\.[a-z0-9]+$).*)"],
};
