/* The About dropdown in the header. Labels equal the page titles; the one-line notes only describe what kind of page it is
   (no claims). Pages under /about/ appear here and nowhere else in the header, so each page has one place (see menu.ts). */
export type AboutLink = { label: string; href: string; note: string };
export type AboutColumn = { title: string; links: AboutLink[]; foot: { label: string; href: string } };

export const ABOUT_MENU: AboutColumn[] = [
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about/our-story", note: "Where Lead27 comes from" },
      { label: "Mission & Vision", href: "/about/mission-and-vision", note: "Purpose and direction" },
      { label: "Our Values", href: "/about/our-values", note: "Principles we work by" },
      { label: "Leadership", href: "/about/leadership", note: "Who leads Lead27" },
      { label: "Our Team", href: "/about/our-team", note: "Teams and roles" },
    ],
    foot: { label: "About", href: "/about" },
  },
  {
    title: "Proof & Presence",
    links: [
      { label: "Locations", href: "/about/locations", note: "Offices and regions" },
      { label: "Careers", href: "/careers", note: "Working with us" },
      { label: "News", href: "/news", note: "Announcements" },
      { label: "Media & Press Kit", href: "/media-and-press-kit", note: "Resources for press" },
    ],
    foot: { label: "Recognition", href: "/recognition" },
  },
];

export const ABOUT_HREFS = new Set(ABOUT_MENU.flatMap((c) => [...c.links.map((l) => l.href), c.foot.href]));
