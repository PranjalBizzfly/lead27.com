/* Pricing plans: the one source for the plan cards, the Fair Pricing section and the Ask chat answers. */
/* Yearly prices are set to 10 x the monthly price (two months free, about 17% off). Proposed figures: confirm before publishing. */
export type Plan = { id: string; name: string; desc: string; monthlyPrice: number; yearlyPrice: number | null; currency: string; features: string[]; featured: boolean; cta: string };
export const PLANS: Plan[] = [
  { id: "free", name: "Free", desc: "For small teams just getting started with lead generation.", monthlyPrice: 0, yearlyPrice: null, currency: "INR", features: ["3 scrape queries", "Website enrichment", "Lead dashboard & CSV export", "1 admin user"], featured: false, cta: "Start Free" },
  { id: "growth", name: "Growth", desc: "For growing teams that need deeper insights and automation.", monthlyPrice: 2999, yearlyPrice: 29990, currency: "INR", features: ["50 scrape queries / mo", "AI lead scoring & outreach", "Full team & 7 role modules", "SEO & website-build reports", "Per-org API keys"], featured: true, cta: "Start Growth" },
  { id: "scale", name: "Scale", desc: "For high-volume operations that demand dedicated infrastructure.", monthlyPrice: 9999, yearlyPrice: 99990, currency: "INR", features: ["Unlimited queries", "Distributed scrape fleet", "Multi-source (LinkedIn, IndiaMART)", "Priority support & SLA", "Dedicated success manager"], featured: false, cta: "Choose Scale" },
];
