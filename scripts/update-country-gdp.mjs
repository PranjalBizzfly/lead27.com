// Refreshes src/content/fair-price-countries.json from the World Bank API
// (indicator NY.GDP.PCAP.CD, GDP per capita in current US$, most recent reported year per country).
// Usage: node scripts/update-country-gdp.mjs
// Only GDP data is written here. Discount rates live in src/content/fair-price.ts.
import fs from "node:fs";

const API = "https://api.worldbank.org/v2";
const get = async (path) => {
  const res = await fetch(`${API}${path}${path.includes("?") ? "&" : "?"}format=json&per_page=400`);
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return (await res.json())[1];
};

const countries = (await get("/country")).filter((c) => c.region?.id && c.region.id !== "NA"); // drop aggregates
const values = await get("/country/all/indicator/NY.GDP.PCAP.CD?mrnev=1");
const byIso3 = new Map(values.filter((v) => v.value != null).map((v) => [v.countryiso3code, v]));

const out = countries
  .map((c) => {
    const v = byIso3.get(c.id);
    return {
      name: c.name,
      code: c.iso2Code,
      code3: c.id,
      region: c.region.value.trim(),
      incomeGroup: c.incomeLevel?.value?.trim() || null,
      gdpPerCapita: v ? Math.round(v.value) : null,
      gdpYear: v ? Number(v.date) : null,
    };
  })
  .filter((c) => /^[A-Z]{2}$/.test(c.code))
  .sort((a, b) => a.name.localeCompare(b.name));

const file = "src/content/fair-price-countries.json";
fs.writeFileSync(
  file,
  JSON.stringify({ source: "World Bank, World Development Indicators (NY.GDP.PCAP.CD), current US$", fetchedAt: new Date().toISOString().slice(0, 10), countries: out }, null, 1) + "\n",
);
console.log(`${out.length} countries, ${out.filter((c) => c.gdpPerCapita == null).length} without GDP data -> ${file}`);
