/**
 * Verified facts. Source: the LEAD27 project brief (the reference site https://lead-27.com/
 * returned HTTP 403 to automated audits, see docs/reference-website-audit.md).
 * Do NOT add facts here unless they are verified against an official LEAD27 source.
 */
export const site = {
  name: "LEAD27",
  tagline: "Navigate Through Tensions",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lead27.com",
  officialReference: "https://lead-27.com/",
  edition2026: {
    date: "19 November 2026",
    isoDate: "2026-11-19",
    venue: "The Circle",
    city: "Zurich",
    country: "Switzerland",
    // The event date has passed. No future edition is verified.
    status: "past" as const,
  },
};

export const themes = [
  {
    key: "performance",
    name: "Performance vs. Possibility",
    path: "/performance-vs-possibility",
    short: "Leadership, performance, resilience, strategic decisions and long-term value.",
    poleA: "Performance",
    poleB: "Possibility",
    tension:
      "Leaders are asked to deliver results today while creating the conditions for tomorrow. Over-focusing on performance exhausts the future; over-focusing on possibility starves the present.",
  },
  {
    key: "transformation",
    name: "Transformation vs. Capacity",
    path: "/transformation-vs-capacity",
    short: "Organisational transformation, culture, people, adaptability and change.",
    poleA: "Transformation",
    poleB: "Capacity",
    tension:
      "Organisations must change continuously, yet every change draws on finite human and organisational capacity. Transformation without capacity becomes fatigue; capacity without transformation becomes stagnation.",
  },
  {
    key: "human-machine",
    name: "Human vs. Machine",
    path: "/human-vs-machine",
    short: "Artificial intelligence, technology, innovation, trust, governance and human accountability.",
    poleA: "Human",
    poleB: "Machine",
    tension:
      "Intelligent technology expands what organisations can do, while raising new questions about trust, governance and who remains accountable. Leaders must use the machine while keeping people in charge.",
  },
] as const;

export type ThemeKey = (typeof themes)[number]["key"];
