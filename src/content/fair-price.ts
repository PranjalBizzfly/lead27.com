/* Fair Price Guarantee: country-based discount configuration.
 *
 * HOW TO UPDATE
 * - GDP data: run `node scripts/update-country-gdp.mjs` (World Bank API) to refresh fair-price-countries.json.
 * - Discount rates: edit TIERS below. Each tier covers a GDP-per-capita band (US$).
 * - Single-country exceptions: add them to OVERRIDES (ISO 3166-1 alpha-2 code -> tier id).
 * - Publishing: rates stay hidden ("To be confirmed") until DISCOUNTS_APPROVED is true.
 *
 * The discount values in TIERS are PLACEHOLDERS. They are not an approved Lead27 offer.
 * Do not set DISCOUNTS_APPROVED to true until Lead27 has signed off the rates.
 */
import data from "./fair-price-countries.json";

export const DISCOUNTS_APPROVED = false;

export type TierId = "standard" | "tier-1" | "tier-2" | "tier-3" | "review";
export type Tier = { id: TierId; label: string; minGdp: number | null; maxGdp: number | null; discount: number | null; note: string };

/** Ordered from highest GDP band to lowest. `discount` is a whole percentage (PLACEHOLDER values). */
export const TIERS: Tier[] = [
  { id: "standard", label: "Standard", minGdp: 30000, maxGdp: null, discount: 0, note: "Standard list price." },
  { id: "tier-1", label: "Tier 1", minGdp: 12000, maxGdp: 30000, discount: 20, note: "Placeholder rate, pending approval." },
  { id: "tier-2", label: "Tier 2", minGdp: 4000, maxGdp: 12000, discount: 40, note: "Placeholder rate, pending approval." },
  { id: "tier-3", label: "Tier 3", minGdp: 0, maxGdp: 4000, discount: 60, note: "Placeholder rate, pending approval." },
  { id: "review", label: "Individual Review", minGdp: null, maxGdp: null, discount: null, note: "No current GDP data. Eligibility is reviewed case by case." },
];

/** Per-country exceptions, e.g. { XX: "tier-2" }. Empty by default. */
export const OVERRIDES: Partial<Record<string, TierId>> = {};

/** Friendlier display names for World Bank country names. */
const DISPLAY_NAMES: Record<string, string> = {
  "Bahamas, The": "Bahamas",
  "Congo, Dem. Rep.": "Congo (Democratic Republic)",
  "Congo, Rep.": "Congo (Republic)",
  "Egypt, Arab Rep.": "Egypt",
  "Gambia, The": "Gambia",
  "Hong Kong SAR, China": "Hong Kong SAR",
  "Iran, Islamic Rep.": "Iran",
  "Korea, Dem. People's Rep.": "North Korea",
  "Korea, Rep.": "South Korea",
  "Lao PDR": "Laos",
  "Macao SAR, China": "Macao SAR",
  "Micronesia, Fed. Sts.": "Micronesia",
  "Russian Federation": "Russia",
  "Slovak Republic": "Slovakia",
  "St. Kitts and Nevis": "Saint Kitts and Nevis",
  "St. Lucia": "Saint Lucia",
  "St. Martin (French part)": "Saint Martin (French part)",
  "St. Vincent and the Grenadines": "Saint Vincent and the Grenadines",
  "Syrian Arab Republic": "Syria",
  "Turkiye": "Türkiye",
  "Venezuela, RB": "Venezuela",
  "Viet Nam": "Vietnam",
  "Yemen, Rep.": "Yemen",
  "Kyrgyz Republic": "Kyrgyzstan",
  "Somalia, Fed. Rep.": "Somalia",
  "Puerto Rico (US)": "Puerto Rico",
  "Virgin Islands (U.S.)": "U.S. Virgin Islands",
};

export type CountryRow = {
  name: string;
  code: string;
  /** ISO 3166-1 alpha-3 code, shown in the table. */
  code3: string;
  region: string;
  gdpPerCapita: number | null;
  gdpYear: number | null;
  tier: TierId;
};

const tierFor = (code: string, gdp: number | null): TierId => {
  const o = OVERRIDES[code];
  if (o) return o;
  if (gdp == null) return "review";
  return (TIERS.find((t) => t.minGdp != null && gdp >= t.minGdp && (t.maxGdp == null || gdp < t.maxGdp))?.id ?? "review") as TierId;
};

export const COUNTRIES: CountryRow[] = data.countries
  .map((c) => ({
    name: DISPLAY_NAMES[c.name] ?? c.name,
    code: c.code,
    code3: c.code3,
    region: c.region,
    gdpPerCapita: c.gdpPerCapita,
    gdpYear: c.gdpYear,
    tier: tierFor(c.code, c.gdpPerCapita),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const GDP_SOURCE = { label: data.source, fetchedAt: data.fetchedAt, url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD" };
export const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;
