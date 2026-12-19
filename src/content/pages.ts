import type { CategoryKey, PageDef, Section } from "./types";
import { site, themes } from "./site";
import { leadershipTopics, performanceTopics, transformationTopics, humanMachineTopics, type Topic } from "./topics";
import { speakerPerspectives, sessionGuides, partnerTopics, boardTopics, hallOfFameTopics, galleryTopics } from "./editorial-sections";
import { frameworks, questionPrompts } from "./frameworks";
import { extraSections, hubGuide } from "./extra-sections";
import { deepSections } from "./deep-sections";
import { corporatePages } from "./corporate";
import { workshopTopics,communityTopics, insightTopics, resourceTopics, extraEditorialTopics } from "./editorial";

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const ev = site.edition2026;
const eventLine = `LEAD27 2026 took place on ${ev.date} at ${ev.venue}, ${ev.city}, ${ev.country}.`;
const editorialNote =
  "This is LEAD27 editorial content exploring the conference themes. It is not official event information.";

/* ------------------------------------------------------------------ */
/* Category metadata                                                   */
/* ------------------------------------------------------------------ */
/** Board & Hall Of Fame articles live under one URL that matches the section name. */
export const BOARD_BASE = "/board-and-hall-of-fame";
export const boardArticlePaths = new Set(boardTopics.map(([t]) => `${BOARD_BASE}/${slugify(t)}`));
export const hallOfFameArticlePaths = new Set(hallOfFameTopics.map(([t]) => `${BOARD_BASE}/${slugify(t)}`));

export const categories: Record<CategoryKey, { label: string; hub: string }> = {
  main: { label: "Conference", hub: "/the-conference" },
  themes: { label: "Conference Themes & Leadership Topics", hub: "/conference-themes-and-leadership-topics" },
  performance: { label: "Performance vs. Possibility", hub: "/performance-vs-possibility" },
  transformation: { label: "Transformation vs. Capacity", hub: "/transformation-vs-capacity" },
  "human-machine": { label: "Human vs. Machine", hub: "/human-vs-machine" },
  speakers: { label: "Speakers", hub: "/speakers" },
  sessions: { label: "Sessions & Presentations", hub: "/sessions-and-presentations" },
  workshops: { label: "Workshops & Program", hub: "/workshops-and-program" },
  community: { label: "Networking & Community", hub: "/networking-and-community" },
  partners: { label: "Partners & Sponsors", hub: "/partners-and-sponsors" },
  board: { label: "Board & Hall Of Fame", hub: "/board-members" },
  gallery: { label: "Gallery & Archives", hub: "/gallery-and-archives" },
  insights: { label: "Blog & Leadership Insights", hub: "/blog-and-leadership-insights" },
  resources: { label: "Resources & Conference Guides", hub: "/resources-and-conference-guides" },
  legal: { label: "Help & Legal", hub: "/frequently-asked-questions" },
  editorial: { label: "Perspectives", hub: "/perspectives" },
  company: { label: "Company", hub: "/about" },
  solutions: { label: "Solutions", hub: "/solutions" },
  learn: { label: "Learn", hub: "/blog" },
  business: { label: "Partners & Vendors", hub: "/vendors" },
  trust: { label: "Trust Centre", hub: "/trust-centre" },
  support: { label: "Support & Contact", hub: "/support-and-contact" },
  integrity: { label: "Speak Up", hub: "/speak-up" },
  policies: { label: "Legal Centre", hub: "/legal-centre" },
  platform: { label: "Platform Ecosystem", hub: "/platform-ecosystem" },
  deals: { label: "Live Deals", hub: "/live-deals" },
};

/* ------------------------------------------------------------------ */
/* Editorial topic pages                                               */
/* ------------------------------------------------------------------ */
function topicPages(
  list: Topic[],
  base: string,
  category: CategoryKey,
  frame: { label: string; context: string; practice: (t: string) => string; apply: (t: string) => string },
): PageDef[] {
  const paths = list.map(([t]) => `${base}/${slugify(t)}`);
  const fw = frameworks[category] ?? frameworks.default;
  return list.map(([title, angle, qs], i) => {
    const questions = qs.split("|");
    const rot = <T,>(arr: T[], n: number) => arr.map((_, k) => arr[(k + n) % arr.length]);
    const signs = rot(fw.signs, i).slice(0, 4);
    const practices = rot(fw.practices, i);
    const pitfalls = rot(fw.pitfalls, i);
    const others = themes.map(
      (th) => `${th.name}: ask how ${title.toLowerCase()} affects the balance between ${th.poleA.toLowerCase()} and ${th.poleB.toLowerCase()}. ${th.short}`,
    );
    const sections: Section[] = [
      { heading: "Why It Matters", body: [angle, frame.context, `This article looks at ${title.toLowerCase()} as a tension to navigate rather than a problem to solve once and for all. That shift helps leaders replace false either/or choices with deliberate, explained positions that can be revisited as conditions change.`] },
      { heading: "The Tension In Practice", body: [frame.practice(title), fw.practice(title)] },
      { heading: "Warning Signs", body: [fw.signsIntro], bullets: signs },
      { heading: "Practical Approaches", body: [`Leaders working on ${title.toLowerCase()} can start with these approaches:`], bullets: practices },
      { heading: "Common Pitfalls", body: ["Avoid these patterns, which often make the tension harder to navigate:"], bullets: pitfalls },
      { heading: "Questions For Leaders", body: questions.map((q, k) => `${q} ${questionPrompts[(k + i) % questionPrompts.length]}`) },
      { heading: "A 30-Day Experiment", body: [fw.experiment(title), frame.apply(title)] },
      { heading: "Connections To The Three LEAD27 Themes", body: ["No tension stands alone. Look at this topic through each of the three central themes:"], bullets: others },
      { heading: "Key Takeaways", body: [editorialNote], bullets: [angle, practices[0], `Start with this question: ${questions[0]}`, "Navigate the tension deliberately and keep revisiting your position."] },
    ];
    const related = [paths[(i + 1) % paths.length], paths[(i + 2) % paths.length], base];
    return {
      path: paths[i],
      category,
      title,
      description: `${angle} An editorial perspective from LEAD27 (${frame.label}).`.slice(0, 158),
      eyebrow: frame.label,
      intro: angle,
      sections,
      status: "editorial",
      related,
      kind: "article",
    };
  });
}

const themeFrame = (key: (typeof themes)[number]["key"]) => {
  const th = themes.find((t) => t.key === key)!;
  return {
    label: th.name,
    context: th.tension,
    practice: (t: string) =>
      `In the context of ${t.toLowerCase()}, the pull between ${th.poleA.toLowerCase()} and ${th.poleB.toLowerCase()} rarely has a permanent answer. Effective leaders name the tension openly, agree which signals show that one side is being neglected, and revisit the balance as conditions change.`,
    apply: (t: string) =>
      `Pick one current decision related to ${t.toLowerCase()} and describe it explicitly as a ${th.name} tension. Ask what each side protects, and what you would see if either side were being neglected.`,
  };
};

/* ------------------------------------------------------------------ */
/* Pending slots (verified content required)                           */
/* ------------------------------------------------------------------ */
export function slots(n: number, base: string, prefix: string, category: CategoryKey, noun: string, hub: string): PageDef[] {
  return Array.from({ length: n }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      path: `${base}/${prefix}-${num}`,
      category,
      title: `${noun} ${num}`,
      description: `Reserved LEAD27 ${noun.toLowerCase()} page awaiting verified content from the official LEAD27 source.`,
      eyebrow: categories[category].label,
      intro: `This page is reserved for a verified ${noun.toLowerCase()}. It will be published once details are confirmed against official LEAD27 sources. LEAD27 does not publish unverified names, biographies, logos or images.`,
      sections: [
        {
          heading: "Content Status",
          body: [
            `Verification pending. The official reference website could not be audited automatically, so no ${noun.toLowerCase()} details are shown here.`,
            "Editors: add the verified record in src/content/verified.ts. This page then shows the real content and becomes indexable.",
          ],
        },
      ],
      status: "pending",
      related: [hub, "/the-conference", "/contact"],
      kind: "slot",
    };
  });
}

/* ------------------------------------------------------------------ */
/* Hand-written pages                                                  */
/* ------------------------------------------------------------------ */
const h = (p: Omit<PageDef, "status" | "related"> & Partial<Pick<PageDef, "status" | "related">>): PageDef => ({
  status: "official",
  related: [],
  ...p,
});

const themeHubs: PageDef[] = themes.map((th) =>
  h({
    path: th.path,
    category: th.key as CategoryKey,
    title: th.name,
    description: `${th.name}: one of the three central LEAD27 themes. ${th.short}`,
    eyebrow: "Central Theme",
    intro: th.tension,
    kind: "hub",
    sections: [
      { heading: "What This Theme Covers", body: [`${th.name} brings together ${th.short.toLowerCase()}`] },
      {
        heading: `${th.poleA} And ${th.poleB}`,
        body: [
          `Neither ${th.poleA.toLowerCase()} nor ${th.poleB.toLowerCase()} is the "right" answer. LEAD27 treats both as legitimate leadership demands that need to be held together, under the conference message: Navigate Through Tensions.`,
        ],
      },
    ],
  }),
);

const main: PageDef[] = [
  h({ path: "/", category: "main", title: "LEAD27 | Navigate Through Tensions", description: "LEAD27 is an international leadership conference built around one message: Navigate Through Tensions.", eyebrow: "Leadership Conference", intro: eventLine, kind: "hub", sections: [] }),
  h({ path: "/about", category: "main", title: "About", description: "About LEAD27, the international leadership conference built around the message Navigate Through Tensions.", eyebrow: "About", intro: "LEAD27 is an international leadership conference for executives who face competing demands every day and want to navigate them deliberately.", kind: "article", related: ["/navigate-through-tensions", "/the-conference", "/conference-themes-and-leadership-topics"], sections: [
    { heading: "Our Message", body: ["The central message of LEAD27 is Navigate Through Tensions. Leadership rarely means choosing between right and wrong. More often it means holding two legitimate demands together."] },
    { heading: "Three Central Themes", body: ["The conference is organised around three tensions:"], bullets: themes.map((t) => `${t.name}: ${t.short}`) },
    { heading: "What The Conference Covers", body: ["LEAD27 covers conference speakers, leadership development, executive networking, business transformation, workshops, sessions, community and industry participation."] },
  ] }),
  h({ path: "/the-conference", category: "main", title: "The Conference", description: `The LEAD27 conference: ${eventLine}`, eyebrow: "LEAD27 2026", intro: eventLine, kind: "hub", related: ["/venue", "/registration", "/workshops-and-program"], sections: [
    { heading: "Edition 2026", body: [eventLine, "The 2026 edition has taken place. Information about future editions will appear here only once it is officially announced."] },
    { heading: "Conference Format", body: ["The conference brings together sessions, presentations, workshops and executive networking around the three central themes."] },
  ] }),
  h({ path: "/navigate-through-tensions", category: "main", title: "Navigate Through Tensions", description: "The central LEAD27 message: leadership means navigating tensions rather than eliminating them.", eyebrow: "Central Message", intro: "Tensions cannot be solved once and for all. They have to be navigated: with awareness, judgement and courage.", kind: "article", related: themes.map((t) => t.path), sections: [
    { heading: "Problems Versus Tensions", body: ["A problem has a solution. A tension is a lasting relationship between two legitimate demands. Treating a tension like a problem leads to swinging from one extreme to the other."] },
    { heading: "The Three Tensions", body: themes.map((t) => `${t.name}. ${t.tension}`) },
    { heading: "Navigating, Not Choosing", body: ["To navigate means watching for signs that one side is being neglected, and correcting course continuously."] },
  ] }),
  h({ path: "/venue", category: "main", title: "Venue", description: `LEAD27 2026 took place at ${ev.venue} in ${ev.city}, ${ev.country}.`, eyebrow: "Venue", intro: `The 2026 edition of LEAD27 was held at ${ev.venue} in ${ev.city}, ${ev.country}.`, kind: "article", related: ["/zurich", "/resources-and-conference-guides/visiting-zurich-practical-orientation", "/the-conference"], sections: [
    { heading: "The Circle, Zurich", body: [`${ev.venue} was the venue of LEAD27 on ${ev.date}. For directions and visitor information, please use the venue's official channels.`] },
  ] }),
  h({ path: "/registration", category: "main", title: "Registration", description: "Registration status for LEAD27. The 2026 edition has taken place; future editions will be announced officially.", eyebrow: "Registration", intro: `Registration for LEAD27 2026 is closed: the conference took place on ${ev.date}.`, kind: "article", related: ["/stay-informed", "/contact", "/the-conference"], sections: [
    { heading: "Future Editions", body: ["No future date has been officially announced. LEAD27 does not publish dates or ticket prices until they are confirmed.", "Subscribe to updates to be notified when official information about a future edition is published."] },
    { heading: "Official Source", body: [`For authoritative registration information, refer to the official LEAD27 website (${site.officialReference}).`] },
  ] }),
  h({ path: "/zurich", category: "main", title: "Zurich", description: "Why Zurich, host city of LEAD27 2026, suits an international leadership conference.", eyebrow: "Host City", intro: "Zurich hosted LEAD27 2026: an international city that combines a global outlook with a Swiss culture of consensus.", status: "editorial", kind: "article", related: ["/venue", "/blog-and-leadership-insights/what-zurich-teaches-about-leadership"], sections: [
    { heading: "An International Meeting Point", body: ["Zurich brings together finance, technology, research and international organisations, which suits a conference about leadership tensions.", editorialNote] },
  ] }),
  h({ path: "/why-attend", category: "main", title: "Why Attend", description: "What leaders gain from LEAD27: perspective on the three central tensions, peer exchange and practical tools.", eyebrow: "Value", intro: "LEAD27 is for leaders who want to think more clearly about the tensions they face.", kind: "article", related: ["/who-should-attend", "/networking-and-community", "/workshops-and-program"], sections: [
    { heading: "What Participants Gain", body: ["The conference offers:"], bullets: ["Perspective on Performance vs. Possibility, Transformation vs. Capacity and Human vs. Machine", "Sessions, presentations and workshops", "Executive networking with peers", "A community that extends beyond the event day"] },
  ] }),
  h({ path: "/who-should-attend", category: "main", title: "Who Should Attend", description: "LEAD27 is designed for executives, board members, transformation leaders and emerging leaders.", eyebrow: "Audience", intro: "LEAD27 speaks to leaders responsible for decisions under competing demands.", status: "editorial", kind: "article", related: ["/why-attend", "/resources-and-conference-guides/guide-for-organisations-sending-teams"], sections: [
    { heading: "Typical Participants", body: ["Based on the conference themes, LEAD27 is relevant for:"], bullets: ["Executives and leadership teams", "Board members", "Transformation, culture and HR leaders", "Technology and AI leaders", "Emerging leaders preparing for more responsibility"] },
  ] }),
  h({ path: "/conference-format", category: "main", title: "Conference Format", description: "How LEAD27 combines sessions, presentations, workshops and networking around three central themes.", eyebrow: "Format", intro: "LEAD27 combines keynote sessions, presentations, workshops and networking.", kind: "article", related: ["/workshops-and-program", "/sessions-and-presentations", "/workshops-and-program"], sections: [
    { heading: "Elements", body: ["Each element of the conference is tied to the central message:"], bullets: ["Sessions and presentations", "Workshops", "Networking and community"] },
  ] }),
  h({ path: "/conference-editions", category: "main", title: "Conference Editions", description: "Overview of LEAD27 editions. Past and future editions are listed only when verified.", eyebrow: "Archive", intro: "Past conference information is kept separate from future announcements.", kind: "hub", related: ["/gallery-and-archives", "/the-conference"], sections: [
    { heading: "2026", body: [eventLine] },
    { heading: "Earlier And Future Editions", body: ["Details of other editions will be added once verified against official LEAD27 sources."] },
  ] }),
  h({ path: "/stay-informed", category: "main", title: "Stay Informed", description: "Subscribe to receive official LEAD27 announcements, including future edition dates once confirmed.", eyebrow: "Newsletter", intro: "Get official LEAD27 announcements as soon as they are published.", kind: "form", related: ["/registration", "/blog-and-leadership-insights"], sections: [] }),
  h({ path: "/press-and-media", category: "main", title: "Press & Media", description: "Press and media information for LEAD27.", eyebrow: "Press", intro: "Media representatives can contact the LEAD27 organisers for official information and materials.", kind: "article", related: ["/contact", "/resources-and-conference-guides/media-and-press-orientation"], sections: [
    { heading: "Media Enquiries", body: ["Please use the contact form and choose the topic 'Press'. Official press materials will be published here once available."] },
  ] }),
  h({ path: "/site-map", category: "main", title: "Site Map", description: "A complete overview of all pages on the LEAD27 website.", eyebrow: "Navigation", intro: "Every page on this website, grouped by section.", kind: "hub", sections: [] }),
  h({ path: "/accessibility", category: "main", title: "Accessibility", description: "LEAD27's accessibility commitment for this website.", eyebrow: "Accessibility", intro: "We want this website to be usable for everyone.", kind: "legal", related: ["/contact"], sections: [
    { heading: "Our Approach", body: ["The site uses semantic HTML, keyboard-accessible navigation, visible focus states, text alternatives for images and respects reduced-motion preferences.", "If you find a barrier, please let us know via the contact form."] },
  ] }),
];

const hub = (path: string, category: CategoryKey, title: string, intro: string, status: PageDef["status"] = "editorial"): PageDef =>
  h({ path, category, title, description: intro.slice(0, 158), eyebrow: categories[category].label, intro, kind: "hub", status, sections: [] });

const legal: PageDef[] = [
  h({ path: "/frequently-asked-questions", category: "legal", title: "Frequently Asked Questions", description: "Answers to common questions about LEAD27, the conference themes, registration status and this website.", eyebrow: "FAQ", intro: "Answers to common questions about LEAD27.", kind: "hub", sections: [] }),
  h({ path: "/contact", category: "legal", title: "Contact", description: "Contact the Lead27 team about a demo, plans and pricing, partnerships, press or support. Choose a reason, or write your own.", eyebrow: "Contact", intro: "Send us a message and the LEAD27 team will reply.", kind: "form", sections: [] }),
  h({ path: "/imprint", category: "legal", title: "Imprint", description: "Legal notice for the LEAD27 website.", eyebrow: "Legal", intro: "Legal notice (Impressum).", kind: "legal", sections: [
    { heading: "Publisher", body: ["The legal entity, registered address and commercial register details of the publisher must be added here from the official LEAD27 imprint before launch. They are not shown because they could not be verified."] },
  ] }),
  h({ path: "/privacy-policy", category: "legal", title: "Privacy Policy", description: "How the LEAD27 website processes personal data.", eyebrow: "Legal", intro: "This policy explains how personal data submitted through this website is handled.", kind: "legal", sections: [
    { heading: "Data We Process", body: ["Contact form: name, email address, organisation (optional), topic and message, used only to answer your enquiry.", "Newsletter: email address, used only to send LEAD27 announcements. You can unsubscribe at any time."] },
    { heading: "Hosting And Logs", body: ["The hosting provider may process technical access data (for example IP address and time of access) to operate the website securely."] },
    { heading: "Your Rights", body: ["You can request access, correction or deletion of your data under the Swiss Federal Act on Data Protection (FADP) and, where applicable, the GDPR."] },
    { heading: "Controller", body: ["Controller details will be added from the official LEAD27 imprint before launch."] },
  ] }),
  h({ path: "/terms-of-use", category: "legal", title: "Terms Of Use", description: "Terms governing the use of the LEAD27 website.", eyebrow: "Legal", intro: "By using this website you accept these terms.", kind: "legal", sections: [
    { heading: "Content", body: ["Official event information is identified as such. Editorial content explores the conference themes and is not official event information."] },
    { heading: "Intellectual Property", body: ["LEAD27 branding and content are protected. Reuse requires prior written permission."] },
    { heading: "Liability", body: ["Information is provided with care but without warranty. Event details are authoritative only when confirmed by official LEAD27 channels."] },
  ] }),
];

/* ------------------------------------------------------------------ */
/* Assemble                                                            */
/* ------------------------------------------------------------------ */
const simpleFrame = (label: string, context: string) => ({
  label,
  context,
  practice: (t: string) => `${t} is not a one-off exercise. Leaders who return to it regularly get the most from it.`,
  apply: (t: string) => `Choose one idea from "${t}" and try it within the next two weeks. Then note what changed.`,
});

export const pages: PageDef[] = [
  ...main,
  hub("/conference-themes-and-leadership-topics", "themes", "Conference Themes & Leadership Topics", "Leadership topics connected to the LEAD27 message Navigate Through Tensions."),
  ...topicPages(leadershipTopics.slice(0, 29), "/conference-themes-and-leadership-topics", "themes", simpleFrame("Leadership Topics", "Every leadership topic here is seen through the LEAD27 message: Navigate Through Tensions.")),
  themeHubs[0], ...topicPages(performanceTopics.slice(0, 29), "/performance-vs-possibility", "performance", themeFrame("performance")),
  themeHubs[1], ...topicPages(transformationTopics.slice(0, 29), "/transformation-vs-capacity", "transformation", themeFrame("transformation")),
  themeHubs[2], ...topicPages(humanMachineTopics.slice(0, 29), "/human-vs-machine", "human-machine", themeFrame("human-machine")),
  hub("/speakers", "speakers", "Speakers", "Leadership perspectives by role. Individual speaker profiles are published only with verified names, photos and biographies."),
  ...topicPages(speakerPerspectives, "/speakers", "speakers", simpleFrame("Speaker Perspectives", "These perspectives explore how different leadership roles experience the LEAD27 tensions. They describe roles, not specific speakers.")),
  hub("/sessions-and-presentations", "sessions", "Sessions & Presentations", "Discussion guides on the LEAD27 themes. Official session details are published once verified."),
  ...topicPages(sessionGuides, "/sessions-and-presentations", "sessions", simpleFrame("Session Discussion Guides", "Discussion guides help leadership teams carry conference themes into their own conversations.")),
  hub("/workshops-and-program", "workshops", "Workshops & Program", "Workshop methods and program guidance to help participants turn insight into action."),
  ...topicPages(workshopTopics, "/workshops-and-program", "workshops", simpleFrame("Workshops & Program", "LEAD27 workshops aim to turn conference insight into leadership practice.")),
  hub("/networking-and-community", "community", "Networking & Community", "Executive networking and the LEAD27 community: conversations that continue beyond the event."),
  ...topicPages(communityTopics, "/networking-and-community", "community", simpleFrame("Networking & Community", "Executive networking is a core part of the LEAD27 experience.")),
  hub("/partners-and-sponsors", "partners", "Partners & Sponsors", "How industries take part in LEAD27. Current partners and previous contributors are listed once verified."),
  h({ path: "/partners-and-sponsors/become-a-partner", category: "partners", title: "Become A Partner", description: "Interested in partnering with LEAD27? Contact the team to discuss partnership opportunities.", eyebrow: "Partners & Sponsors", intro: "Organisations that share the LEAD27 commitment to leadership can get in touch to discuss partnership.", kind: "article", related: ["/contact", "/partners-and-sponsors"], sections: [
    { heading: "How To Start", body: ["Use the contact form and choose the topic 'Partnership'. The team will share current partnership information. LEAD27 publishes no partnership packages or prices until they are confirmed."] },
  ] }),
  ...topicPages(partnerTopics, "/partners-and-sponsors", "partners", simpleFrame("Partners & Industry", "Industry participation brings many perspectives into the LEAD27 conversation. No specific partner is described here.")),
  hub("/board-members", "board", "Board Members", "Board governance perspectives. Board member profiles are published once verified."),
  hub("/hall-of-fame", "board", "Hall Of Fame", "Recognising leadership that navigates tension. Hall of Fame entries are published once verified."),
  ...topicPages(boardTopics, BOARD_BASE, "board", simpleFrame("Board & Governance", "Good governance keeps leadership tensions visible and well managed.")),
  ...topicPages(hallOfFameTopics, BOARD_BASE, "board", simpleFrame("Hall Of Fame", "Recognition at LEAD27 is about how leaders navigate tension.")),
  hub("/gallery-and-archives", "gallery", "Gallery & Archives", "The LEAD27 archive and image guidelines. Only official conference photography is published."),
  ...topicPages(galleryTopics, "/gallery-and-archives", "gallery", simpleFrame("Gallery & Archives", "The LEAD27 archive keeps past editions clearly separate from future announcements.")),
  hub("/blog-and-leadership-insights", "insights", "Blog & Leadership Insights", "Editorial articles exploring the leadership tensions at the heart of LEAD27."),
  ...topicPages(insightTopics, "/blog-and-leadership-insights", "insights", simpleFrame("Leadership Insights", "LEAD27 insights explore leadership through the lens of tension rather than simple answers.")),
  hub("/resources-and-conference-guides", "resources", "Resources & Conference Guides", "Practical guides for participants, teams and organisations engaging with LEAD27."),
  ...topicPages(resourceTopics, "/resources-and-conference-guides", "resources", simpleFrame("Resources & Guides", "Practical guidance helps participants and organisations get lasting value from LEAD27.")),
  ...legal,
  hub("/perspectives", "editorial", "Perspectives", "Longer editorial perspectives on the philosophy behind Navigate Through Tensions."),
  ...topicPages(extraEditorialTopics, "/perspectives", "editorial", simpleFrame("Perspectives", "These perspectives look at the ideas behind the LEAD27 message.")),
];
const CONFERENCE_PAGES = pages.length;
pages.push(...corporatePages);

const corporatePaths = new Set(corporatePages.map((x) => x.path));

// Enrich hand-written and hub pages with additional sections.
for (const p of pages) {
  const extra = extraSections[p.path];
  if (extra) p.sections = [...p.sections, ...extra];
  const deep = deepSections[p.path];
  if (deep) p.sections = [...p.sections, ...deep];
  // The reading guide is written for the conference articles (Navigate Through Tensions, 30-day experiments). Lead27 product and
  // company hubs (corporatePages) have their own written sections and must not get it.
  if (p.kind === "hub" && !corporatePaths.has(p.path) && !["/", "/frequently-asked-questions", "/site-map", "/the-conference", "/conference-editions"].includes(p.path)) {
    const childPrefix = p.path + "/";
    const count = pages.filter((x) => x.path.startsWith(childPrefix)).length;
    if (count) p.sections = [...p.sections, ...hubGuide(categories[p.category].label === p.title ? p.title : `${p.title}`, count)];
  }
}

export const pageByPath = new Map(pages.map((p) => [p.path, p]));
export const pagesInCategory = (c: CategoryKey) => pages.filter((p) => p.category === c);

// Build-time guard: the 300 conference pages stay intact, and every route is unique.
if (CONFERENCE_PAGES !== 300 || pageByPath.size !== pages.length) {
  throw new Error(`Expected 300 conference pages and unique routes, got ${CONFERENCE_PAGES} conference / ${pages.length} total (${pageByPath.size} unique)`);
}
