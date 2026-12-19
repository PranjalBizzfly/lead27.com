import type { NextConfig } from "next";
import pageRedirects from "./src/content/redirects.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // The copyright year shown in prerendered HTML (the browser then shows the live year). Never edit by hand.
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  partialPrefetching: true,
  // Old URLs from before pages were renamed to match their page names (one hop each, no chains).
  async redirects() {
    return pageRedirects;
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
