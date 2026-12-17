import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { verified } from "@/content/verified";
import { site } from "@/content/site";
import { publicPath } from "@/content/urls";

// Generated Legal Centre copies of the real policy pages; they redirect to the real pages (see redirects.json).
const DUPLICATE_OF_REAL_POLICY = new Set(["/legal-centre/privacy-policy", "/legal-centre/terms-and-conditions"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const verifiedPaths = new Set(verified.map((v) => v.path));
  const product = ["features", "workflow", "pricing", "faq", "contact"].map((slug) => ({ url: `${site.url}/product/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 }));
  const standalone = [{ url: `${site.url}/lead27`, changeFrequency: "monthly" as const, priority: 0.9 }, { url: `${site.url}/company/recognition`, changeFrequency: "monthly" as const, priority: 0.6 }, { url: `${site.url}/pricing/fair-price-guarantee`, changeFrequency: "monthly" as const, priority: 0.7 }];
  return [...product, ...standalone, ...pages
    .filter((p) => !DUPLICATE_OF_REAL_POLICY.has(p.path))
    .filter((p) => p.status !== "pending" || verifiedPaths.has(p.path))
    .map((p) => ({
      url: site.url + (p.path === "/" ? "" : publicPath(p.path)),
      changeFrequency: (p.kind === "hub" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p.path === "/" ? 1 : p.kind === "hub" ? 0.8 : 0.6,
    }))];
}
