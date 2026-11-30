import type { NextConfig } from "next";
import pageRedirects from "./src/content/redirects.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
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
