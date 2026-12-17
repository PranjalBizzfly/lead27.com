// Public URLs mirror the header menu: /<header section>/<page path>, e.g. /conference/about/our-story.
// Page paths inside the code stay as ids; proxy.ts serves the public URL and redirects the old one.
import { buildSiteMenu } from "./menu";

const toPublic = new Map<string, string>();
for (const section of buildSiteMenu().sectionPages) {
  if (section.label === "Lead27") continue; // product pages already live under /product
  const prefix = "/" + section.label.toLowerCase();
  for (const { href } of section.pages)
    if (href !== prefix && !href.startsWith(prefix + "/")) toPublic.set(href, prefix + href);
}
const toInternal = new Map([...toPublic].map(([internal, pub]) => [pub, internal]));

/** Every internal path whose public URL differs, for client-side link resolution (see lib/public-path). */
export const publicPathMap: Record<string, string> = Object.fromEntries(toPublic);
export const publicPath = (path: string) => toPublic.get(path) ?? path;
export const internalPath = (path: string) => toInternal.get(path);
