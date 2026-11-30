import type { Section } from "./types";

/**
 * Additional sections appended to hand-written conference, hub, form and legal pages
 * so that every page carries substantial content. Facts are limited to verified brief facts.
 */
export const extraSections: Record<string, Section[]> = {
  "/about": [
    { heading: "Why Tensions?", body: ["Most leadership frameworks promise answers. LEAD27 starts from a different observation: the hardest leadership challenges are not problems with a single solution, but tensions between demands that are both legitimate. Results and renewal, change and stability, technology and human judgement all need attention at the same time.", "By naming these tensions, LEAD27 gives leaders a shared language to discuss trade-offs openly, rather than swinging from one extreme to the other."] },
    { heading: "Who LEAD27 Is For", body: ["LEAD27 speaks to executives, board members, transformation and people leaders, technology leaders and emerging leaders. Anyone responsible for decisions under competing demands will recognise the tensions at its heart."] },
    { heading: "Official And Editorial Content", body: ["This website separates official event information, such as dates and venue, from editorial content that explores the conference themes. Each page shows a label so you always know which kind you are reading."] },
  ],
  "/the-conference": [
    { heading: "Built Around Three Tensions", body: ["The conference program is organised around Performance vs. Possibility, Transformation vs. Capacity and Human vs. Machine. Together they cover leadership, performance, resilience and long-term value; culture, people, adaptability and change; and AI, innovation, trust, governance and human accountability."] },
    { heading: "What Happens At LEAD27", body: ["LEAD27 combines several formats:"], bullets: ["Sessions and presentations that frame the central tensions", "Workshops that turn insight into practice", "Executive networking between sessions", "A community that continues the conversation after the event"] },
    { heading: "Past And Future", body: ["The 2026 edition has taken place. Future editions will be announced only through official LEAD27 channels. Subscribe to updates to be informed."] },
  ],
  "/navigate-through-tensions": [
    { heading: "Four Habits Of Leaders Who Navigate Tension", body: ["Navigating tension is a skill that can be practised:"], bullets: ["Name the tension: describe both sides fairly and without caricature", "Know the upsides: understand what each side protects and makes possible", "Watch the signals: agree in advance on the signs that one side is being neglected", "Revisit the position: treat every balance as temporary and review it deliberately"] },
    { heading: "What This Means For Organisations", body: ["Organisations that navigate tension well build it into their structures: different voices represent different sides of key trade-offs, decisions carry review dates, and leaders are rewarded for explaining their reasoning, not only for being right."] },
  ],
  "/venue": [
    { heading: "Planning A Visit", body: ["Zurich is well connected internationally by rail and air. For directions, accessibility information and on-site services, please consult the venue's official channels and any instructions sent to registered participants by the organisers."] },
    { heading: "Accessibility At The Venue", body: ["Participants with specific accessibility needs should contact the LEAD27 team in advance through the contact form, so that arrangements can be discussed."] },
    { heading: "Related Guidance", body: ["Our resource 'Visiting Zurich: Practical Orientation' offers general orientation for international participants. Always confirm practical details with official sources."] },
  ],
  "/registration": [
    { heading: "What To Do Now", body: ["While no future edition has been announced, you can:"], bullets: ["Subscribe to official announcements", "Explore the three central themes and the editorial articles on this site", "Contact the team with questions about past participation or partnerships"] },
    { heading: "How LEAD27 Announces Dates", body: ["New dates, venues and registration details are published only once they are confirmed. Information on this site will be updated at the same time as official announcements."] },
  ],
  "/zurich": [
    { heading: "A City Of Balanced Tensions", body: ["Zurich combines global finance with research and technology, tradition with innovation, and international openness with a Swiss culture of consensus. In many ways the city reflects the tensions that LEAD27 explores."] },
    { heading: "Learning From Swiss Decision Culture", body: ["Swiss institutions are often associated with careful consultation and broad agreement. For international leaders this raises a useful question: when does consensus create stability and commitment, and when does it slow necessary change?"] },
  ],
  "/why-attend": [
    { heading: "Perspective", body: ["Daily leadership pressure narrows attention. A conference built around tensions offers distance to see your own situation more clearly, and a vocabulary to discuss it with your team."] },
    { heading: "Peers", body: ["Conversations with leaders from other organisations and industries often prove the most valuable part of a conference. They show that your tensions are shared, and that others have found different ways to navigate them."] },
    { heading: "Practice", body: ["Workshops and discussion formats help turn ideas into actions you can test when you return to work."] },
  ],
  "/who-should-attend": [
    { heading: "Leadership Teams", body: ["Teams that attend together can use the three themes as a shared framework for their own strategic conversations afterwards."] },
    { heading: "Emerging Leaders", body: ["For leaders preparing for greater responsibility, the conference offers early exposure to the tensions that senior roles bring."] },
    { heading: "Specialists", body: ["Technology, finance, HR and strategy specialists gain a broader view of how their field connects to the tensions faced by the whole organisation."] },
  ],
  "/conference-format": [
    { heading: "Sessions And Presentations", body: ["Sessions frame each tension from different angles and introduce ideas, research and practical experience."] },
    { heading: "Workshops", body: ["Workshops offer smaller, interactive settings to apply ideas to participants' own leadership challenges. See the Workshops & Program section for methods and preparation guidance."] },
    { heading: "Networking", body: ["Time between sessions is designed for conversation. The Networking & Community section offers guidance on making these conversations count."] },
  ],
  "/conference-editions": [
    { heading: "How The Archive Works", body: ["Past conference information is kept separate from future announcements. Archive content is added only when it is verified against official LEAD27 sources. See the Gallery & Archives section for the principles the archive follows."] },
  ],
  "/stay-informed": [
    { heading: "What You Will Receive", body: ["Official LEAD27 announcements only:"], bullets: ["Confirmed dates and venues of future editions", "Registration openings", "Important updates about the conference and community"] },
    { heading: "Your Data", body: ["We use your email address only to send these announcements. You can unsubscribe at any time. See the privacy policy for details."] },
  ],
  "/press-and-media": [
    { heading: "What To Include In A Media Request", body: ["To help the team respond quickly, please include:"], bullets: ["Your name, publication and deadline", "The topic or angle of your story", "The materials or interviews you are requesting"] },
    { heading: "Using LEAD27 Materials", body: ["Please use only official materials and credit them as indicated. Images showing participants may be subject to additional consent requirements."] },
  ],
  "/site-map": [],
  "/accessibility": [
    { heading: "Standards", body: ["We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA."] },
    { heading: "Features", body: ["This website supports:"], bullets: ["Keyboard navigation with visible focus indicators", "A 'skip to content' link", "Semantic headings and landmarks for screen readers", "Labelled form fields and live status messages", "Reduced motion when your system requests it", "Responsive layouts from small phones to large screens"] },
  ],
  "/contact": [
    { heading: "Choosing A Topic", body: ["Selecting the right topic helps us route your message:"], bullets: ["Conference: questions about LEAD27 editions and participation", "Partnership: interest in partnering with LEAD27", "Press: media enquiries and materials", "Website: technical issues or accessibility barriers", "General: anything else"] },
    { heading: "Your Privacy", body: ["We use your details only to answer your enquiry. See the privacy policy for more information."] },
  ],
  "/frequently-asked-questions": [
    { heading: "Didn't Find Your Answer?", body: ["Send us a message using the contact form and choose the topic that fits best."] },
  ],
  "/partners-and-sponsors/become-a-partner": [
    { heading: "Why Partner", body: ["Partnership connects your organisation with leaders who face the same tensions: performance and possibility, transformation and capacity, humans and machines."] },
    { heading: "What To Include In Your Enquiry", body: ["To help us understand your interest, please describe:"], bullets: ["Your organisation and its connection to the conference themes", "What you hope to contribute and to learn", "Your preferred contact person"] },
    { heading: "Our Principles", body: ["LEAD27 values partnerships built on shared values, transparency and independence of content. See 'Principles for Responsible Partnerships' in this section."] },
  ],
  "/imprint": [
    { heading: "Content Responsibility", body: ["Official event information is published by the LEAD27 organisers. Editorial articles explore the conference themes and are labelled as editorial."] },
    { heading: "External Links", body: ["We are not responsible for the content of external websites linked from this site."] },
  ],
  "/terms-of-use": [
    { heading: "Forms", body: ["Information submitted through forms must be accurate and must not infringe the rights of others. Automated or abusive submissions are not permitted."] },
    { heading: "Changes", body: ["These terms may be updated. The version published on this page applies."] },
  ],
};

/** How-to-use guidance added to every hub page. */
export const hubGuide = (label: string, count: number): Section[] => [
  {
    heading: "About This Section",
    body: [
      `${label} contains ${count} pages. Each looks at its subject through the LEAD27 message, Navigate Through Tensions, and links to related topics so you can follow a line of thought across the site.`,
      "Articles follow a consistent structure: why the topic matters, how the tension shows up in practice, warning signs, practical approaches, common pitfalls, reflective questions, a 30-day experiment, connections to the three central themes, and key takeaways.",
    ],
  },
  {
    heading: "How To Use It",
    body: ["Read on your own, or use the articles as material for team discussions:"],
    bullets: ["Pick one article that reflects your current leadership challenge", "Work through the questions on your own before discussing them with colleagues", "Try the 30-day experiment and review what you learned", "Follow the links to explore the same idea through the other themes"],
  },
];
