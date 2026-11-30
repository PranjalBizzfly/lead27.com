import { corporateNav } from "./corporate";
export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const nav: NavItem[] = [
  {
    label: "Conference",
    href: "/the-conference",
    children: [
      { label: "About", href: "/about" },
      { label: "Navigate Through Tensions", href: "/navigate-through-tensions" },
      { label: "Conference Format", href: "/conference-format" },
      { label: "Venue", href: "/venue" },
      { label: "Conference Editions", href: "/conference-editions" },
      { label: "Registration", href: "/registration" },
    ],
  },
  {
    label: "Themes",
    href: "/conference-themes-and-leadership-topics",
    children: [
      { label: "Performance vs. Possibility", href: "/performance-vs-possibility" },
      { label: "Transformation vs. Capacity", href: "/transformation-vs-capacity" },
      { label: "Human vs. Machine", href: "/human-vs-machine" },
      { label: "Conference Themes & Leadership Topics", href: "/conference-themes-and-leadership-topics" },
    ],
  },
  {
    label: "Program",
    href: "/workshops-and-program",
    children: [
      { label: "Speakers", href: "/speakers" },
      { label: "Sessions & Presentations", href: "/sessions-and-presentations" },
      { label: "Workshops & Program", href: "/workshops-and-program" },
    ],
  },
  {
    label: "Community",
    href: "/networking-and-community",
    children: [
      { label: "Networking & Community", href: "/networking-and-community" },
      { label: "Partners & Sponsors", href: "/partners-and-sponsors" },
      { label: "Board Members", href: "/board-members" },
      { label: "Hall Of Fame", href: "/hall-of-fame" },
      { label: "Gallery & Archives", href: "/gallery-and-archives" },
    ],
  },
  {
    label: "Insights",
    href: "/blog-and-leadership-insights",
    children: [
      { label: "Blog & Leadership Insights", href: "/blog-and-leadership-insights" },
      { label: "Perspectives", href: "/perspectives" },
      { label: "Resources & Conference Guides", href: "/resources-and-conference-guides" },
    ],
  },
  ...corporateNav,
];
