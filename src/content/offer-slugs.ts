/* Offer page addresses: /live-deals/<slug> for every campaign in the calendar (src/content/campaigns.ts).
   No imports on purpose, so it is usable from content files, components and tests alike.
   A few older Live Deals pages already used short occasion names (/live-deals/christmas, /new-year...). Those keep
   their addresses and are mapped to the campaign for that occasion below; every other campaign uses its own name. */

export const slugOf = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Existing page address (last part) -> campaign definition id. */
export const DEAL_ALIASES: Record<string, string> = {
  christmas: "christmas-special",
  "new-year": "new-year-special",
  "11-11-singles-day": "singles-day",
  "year-end-clearance": "year-end-celebration",
  easter: "easter-offers",
  "valentines-day": "valentines-special",
  "summer-sale": "summer-special",
  "spring-sale": "spring-campaign",
  halloween: "halloween-offers",
};

const ALIAS_OF_DEF = new Map(Object.entries(DEAL_ALIASES).map(([slug, def]) => [def, slug]));

type DefLike = { id: string; name: string };

/** The one address a campaign lives at. */
export const dealSlug = (def: DefLike) => ALIAS_OF_DEF.get(def.id) ?? slugOf(def.name);
export const dealPath = (def: DefLike) => `/live-deals/${dealSlug(def)}`;

/** Which campaign a /live-deals/<slug> address belongs to, if any. */
export function defForSlug<T extends DefLike>(slug: string, defs: readonly T[]): T | undefined {
  const alias = DEAL_ALIASES[slug];
  return defs.find((d) => (alias ? d.id === alias : slugOf(d.name) === slug));
}
