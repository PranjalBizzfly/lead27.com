export type CategoryKey =
  | "main"
  | "themes"
  | "performance"
  | "transformation"
  | "human-machine"
  | "speakers"
  | "sessions"
  | "workshops"
  | "community"
  | "partners"
  | "board"
  | "gallery"
  | "insights"
  | "resources"
  | "legal"
  | "editorial"
  | "company"
  | "solutions"
  | "learn"
  | "business"
  | "trust"
  | "support"
  | "integrity"
  | "policies"
  | "platform"
  | "deals";

/**
 * official  – facts confirmed by the project brief (theme, three tensions, 2026 date and venue).
 * editorial – original LEAD27 editorial content exploring the conference themes. Not official event information.
 * pending   – a slot reserved for verified content (speaker, session, partner, board member, archive).
 *             Rendered with a clear notice and `noindex` until filled from the reference audit.
 */
export type ContentStatus = "official" | "editorial" | "pending";

export interface Section {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface PageDef {
  path: string; // e.g. "/conference-themes-and-leadership-topics/strategic-patience"
  category: CategoryKey;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  status: ContentStatus;
  related: string[]; // paths
  kind?: "hub" | "article" | "slot" | "form" | "legal";
}
