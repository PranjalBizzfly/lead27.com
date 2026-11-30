/**
 * Section-specific editorial frameworks used to deepen every article.
 * Each framework supplies context, warning signs, practices and pitfalls for its section,
 * so articles in different sections read differently while sharing a consistent structure.
 */
export interface Framework {
  label: string;
  context: string;
  practice: (t: string) => string;
  signsIntro: string;
  signs: string[];
  practices: string[];
  pitfalls: string[];
  experiment: (t: string) => string;
}

const lc = (t: string) => t.toLowerCase();

export const frameworks: Record<string, Framework> = {
  performance: {
    label: "Performance vs. Possibility",
    context: "Leaders are asked to deliver results today while creating the conditions for tomorrow. Over-focusing on performance exhausts the future; over-focusing on possibility starves the present.",
    practice: (t) => `In the context of ${lc(t)}, the pull between delivering today and building tomorrow rarely has a permanent answer. Effective leaders name the tension openly, agree on the signals that show one side is being neglected, and revisit the balance as conditions change. The aim is not a perfect midpoint but a conscious, explained position that the organisation understands.`,
    signsIntro: "Watch for these signals that the balance has tipped too far to one side:",
    signs: ["Every new idea is judged by next quarter's numbers alone", "Experiments are the first budget line cut when targets slip", "Teams describe the strategy as 'more of the same, but faster'", "Conversely: many pilots, few results, and no clear criteria for stopping them", "Talented people leave because there is no room to build something new"],
    practices: ["Ring-fence a visible share of time and budget for future options, and report on it", "Use different success measures for core business and exploration", "Hold explicit 'stop or scale' reviews for every experiment", "Tell one integrated story that links today's results to tomorrow's possibilities"],
    pitfalls: ["Treating possibility as a side project that only happens when results are good", "Copying the performance metrics of the core business onto new ventures", "Letting the loudest short-term voice set the agenda by default"],
    experiment: (t) => `For the next 30 days, reserve one hour each week to work on a possibility linked to ${lc(t)}, with no immediate performance target. At the end of the month, review what you learned and decide whether to stop, continue or scale it.`,
  },
  transformation: {
    label: "Transformation vs. Capacity",
    context: "Organisations must change continuously, yet every change draws on finite human and organisational capacity. Transformation without capacity becomes fatigue; capacity without transformation becomes stagnation.",
    practice: (t) => `When it comes to ${lc(t)}, ambition for change has to meet the reality of what people can absorb. Leaders who navigate this well make capacity visible, sequence change deliberately and are willing to stop initiatives to make room for the ones that matter most.`,
    signsIntro: "These signals suggest change ambition and capacity are out of balance:",
    signs: ["People cannot name the top three change priorities", "The same individuals sit on every project and steering group", "Deadlines slip quietly across many initiatives at once", "Cynicism grows: 'this too shall pass'", "Conversely: the organisation is so protective of stability that obvious change is postponed year after year"],
    practices: ["Keep a single, visible portfolio of all change initiatives", "Estimate the people-capacity cost of a change, not only its financial cost", "Stop or merge initiatives before launching new ones", "Celebrate completed changes, not only launched ones"],
    pitfalls: ["Assuming people can absorb change on top of an unchanged workload", "Measuring transformation by activity rather than adopted behaviour", "Exempting the leadership team from the change it asks of others"],
    experiment: (t) => `For 30 days, track one change related to ${lc(t)} from the perspective of the people affected. Each week, ask two of them what it costs them in time and energy, and remove one obstacle based on what you hear.`,
  },
  "human-machine": {
    label: "Human vs. Machine",
    context: "Intelligent technology expands what organisations can do while raising new questions about trust, governance and who remains accountable. Leaders must use the machine while keeping people in charge.",
    practice: (t) => `In ${lc(t)}, the question is rarely whether to use technology, but how to combine machine capability with human judgement and accountability. Leaders who navigate this well are explicit about where humans decide, how systems are overseen and how trust is earned rather than assumed.`,
    signsIntro: "These signals suggest the human-machine balance needs attention:",
    signs: ["Nobody can say who is accountable for an automated decision", "People accept system outputs without understanding their limits", "Useful tools are ignored because users were never involved", "Technology decisions are delegated entirely to specialists", "Concerns about fairness or transparency surface only after launch"],
    practices: ["Define, in writing, which decisions always require a human", "Involve users early in the design and roll-out of new tools", "Review high-impact systems regularly for accuracy, bias and drift", "Build enough technology literacy at the top to ask the right questions"],
    pitfalls: ["Treating AI as a purely technical project rather than a leadership one", "Assuming that 'human in the loop' works without time, training and authority", "Letting the speed of automation outrun the speed of governance"],
    experiment: (t) => `For 30 days, choose one process connected to ${lc(t)} where technology supports decisions. Document who decides, who checks and who is accountable, and close one gap you discover.`,
  },
  themes: {
    label: "Leadership Topics",
    context: "Every leadership topic here is viewed through the LEAD27 message: Navigate Through Tensions. Instead of looking for a single right answer, leaders learn to hold competing demands and move between them deliberately.",
    practice: (t) => `${t} becomes a tension whenever two legitimate needs compete, such as speed and care, or consistency and flexibility. The leader's task is to make that tension discussable, decide on a position for now, and stay alert to signals that the position needs to change.`,
    signsIntro: "Signals that this topic needs more leadership attention:",
    signs: ["The same debate returns at every leadership meeting without resolution", "Teams receive mixed messages from different leaders", "Decisions are made, then quietly reversed", "People avoid raising the topic because it feels unsafe"],
    practices: ["Name the tension explicitly and describe both sides fairly", "Agree on indicators that show when one side is being neglected", "Set a review date instead of pretending the decision is permanent", "Model the behaviour you expect, especially under pressure"],
    pitfalls: ["Swinging from one extreme to the other after each crisis", "Delegating the tension downwards without clear guidance", "Confusing a temporary compromise with a lasting solution"],
    experiment: (t) => `Over the next 30 days, raise ${lc(t)} as an explicit agenda item in one leadership meeting. Map both sides of the tension together and agree on one signal you will monitor.`,
  },
  speakers: {
    label: "Speaker Perspectives",
    context: "These perspectives explore how different leadership roles experience the LEAD27 tensions. They describe roles and responsibilities, not specific speakers.",
    practice: (t) => `${t} shows how one role sees the tensions. Every role has a characteristic bias: some see performance first, others possibility, others people or technology. Understanding these role perspectives helps leadership teams have better conversations, because each member can name the lens they bring.`,
    signsIntro: "Signals that a role perspective is missing from leadership conversations:",
    signs: ["Decisions are surprised by objections that could have been foreseen", "One function's priorities consistently dominate", "Trade-offs are discovered during implementation rather than in planning", "People from this role feel consulted only after decisions are made"],
    practices: ["Invite the role into the conversation before options are narrowed", "Ask each leader to state the lens they bring to a decision", "Rotate who argues for the side that is currently under-represented", "Build cross-functional pairs for major initiatives"],
    pitfalls: ["Stereotyping roles instead of listening to individuals", "Treating one perspective as automatically right", "Mistaking functional disagreement for personal conflict"],
    experiment: (t) => `In the next 30 days, have a deliberate conversation with someone in the role described in "${t}". Ask which tension they find hardest, and what they wish other leaders understood.`,
  },
  sessions: {
    label: "Session Discussion Guides",
    context: "These discussion guides help leadership teams carry the conference themes into their own conversations. They are designed for 60 to 90 minute team sessions.",
    practice: (t) => `${t} is structured to move a team from observation to action. Start by describing the current reality without judgement, then explore the tension from both sides, and end with one concrete experiment. A neutral discussion leader and a clear time box make the conversation more productive.`,
    signsIntro: "This guide is especially useful when you notice:",
    signs: ["Meetings discuss symptoms but never the underlying tension", "The team agrees in the room but acts differently afterwards", "Some voices dominate while others stay silent", "Important topics are postponed because they feel too big"],
    practices: ["Send the questions in advance so people can reflect", "Begin with individual reflection before group discussion", "Capture both sides of the tension on a visible map", "Close with named owners and a review date"],
    pitfalls: ["Turning the discussion into a presentation", "Rushing to solutions before the tension is understood", "Ending without a concrete next step"],
    experiment: (t) => `Schedule a 60-minute team session within the next 30 days using "${t}". Afterwards, ask each participant to name one thing they will do differently, and review progress after a month.`,
  },
  partners: {
    label: "Partners & Industry",
    context: "Industry participation brings many perspectives into the LEAD27 conversation. These articles discuss sectors and partnership principles. No specific partner is described.",
    practice: (t) => `${t} looks at how a sector experiences the three tensions. Every industry faces performance pressure, transformation demands and technological change, but the mix and intensity differ. Cross-industry dialogue helps leaders see their own situation more clearly.`,
    signsIntro: "Signals that cross-industry dialogue would add value:",
    signs: ["Benchmarks come only from within your own industry", "Your sector's assumptions have not been challenged in years", "Innovation looks very similar across all competitors", "Talent increasingly comes from other industries"],
    practices: ["Seek out leaders from different sectors facing similar tensions", "Share practices openly while protecting confidential information", "Define what you want to learn before engaging", "Follow up conversations with concrete exchanges"],
    pitfalls: ["Treating partnerships as visibility only", "Assuming other industries' solutions transfer unchanged", "Failing to follow up after initial conversations"],
    experiment: (t) => `Within 30 days, arrange one conversation with a leader from a different industry about the theme of "${t}". Note one practice you could adapt.`,
  },
  board: {
    label: "Board & Recognition",
    context: "Good governance keeps leadership tensions visible and well managed, and meaningful recognition honours how leaders navigate tension, not only what they achieve.",
    practice: (t) => `${t} concerns how organisations govern and honour leadership. Boards and recognition programmes face their own tensions, between oversight and trust, and between outcomes and the way they were achieved. Making the criteria explicit is the first step to handling those tensions well.`,
    signsIntro: "Signals that governance or recognition practices need review:",
    signs: ["Board discussions focus on reporting rather than real choices", "Criteria for recognition are unclear or inconsistent", "The same profiles are recognised repeatedly", "Difficult topics are kept off the agenda"],
    practices: ["Make criteria and processes transparent", "Include diverse perspectives in decisions", "Review effectiveness regularly and act on the findings", "Give time to strategic tensions, not only compliance"],
    pitfalls: ["Confusing visibility with impact", "Avoiding conflict at the expense of good oversight", "Letting tradition replace reflection"],
    experiment: (t) => `Over the next 30 days, use the ideas in "${t}" to review one governance or recognition practice in your organisation. Identify one criterion that should be made more explicit.`,
  },
  gallery: {
    label: "Gallery & Archives",
    context: "The LEAD27 archive keeps past editions clearly separate from future announcements, and publishes only official materials with the appropriate rights.",
    practice: (t) => `${t} explains how the archive serves participants and the wider community. A good archive is accurate, respects the rights of the people shown, and turns a single event day into knowledge that can be revisited.`,
    signsIntro: "Principles the archive follows:",
    signs: ["Only official, verified materials are published", "Past and future information are kept clearly apart", "Images and presentations require the appropriate permissions", "Requests from participants are handled promptly"],
    practices: ["Label every item with its edition and source", "Ask for consent before publishing identifiable people", "Credit photographers and presenters correctly", "Give a clear contact route for questions and removals"],
    pitfalls: ["Publishing unverified or unofficial images", "Mixing past event details with future announcements", "Reusing materials without permission"],
    experiment: (t) => `If you took part in LEAD27, use the ideas in "${t}" to review your own notes from the event within 30 days, and share one insight with your team.`,
  },
  default: {
    label: "LEAD27",
    context: "LEAD27 explores leadership through the lens of tension rather than simple answers.",
    practice: (t) => `${t} is not a one-off exercise. Leaders get the most value by returning to it regularly, testing ideas in practice and reflecting on what they learn.`,
    signsIntro: "Signals that this topic deserves your attention now:",
    signs: ["You keep returning to the same unresolved question", "Your team asks for clearer direction on this topic", "Good intentions are not turning into consistent practice", "Peers in other organisations are moving faster on it"],
    practices: ["Start small with one concrete action", "Involve the people who are affected", "Make progress visible", "Reflect regularly on what is working"],
    pitfalls: ["Waiting for perfect conditions before acting", "Trying to change everything at once", "Not following up after an initial burst of energy"],
    experiment: (t) => `Choose one idea from "${t}" and try it within the next 30 days. Note what changed and what you would do differently.`,
  },
};

/** Short prompts that turn each question into guidance (rotated by index). */
export const questionPrompts = [
  "Answer it first on your own, in writing, before discussing it with others. The gap between your answer and your team's is often the most useful insight.",
  "Look for concrete examples from the last three months rather than general impressions. Specific cases make the tension discussable.",
  "Ask someone with a very different role to answer the same question. Their perspective will show what your own position makes hard to see.",
];
