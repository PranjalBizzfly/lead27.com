import type { Topic } from "./topics";

/**
 * Editorial content for the speaker, session, partner, board, Hall of Fame and gallery sections.
 * These pages discuss roles, formats and practices. They deliberately do NOT name or describe
 * real speakers, sessions, partners, board members or honourees. Verified records are added
 * separately via src/content/verified.ts.
 */

/** Speakers section: leadership perspectives by role (no named individuals). */
export const speakerPerspectives: Topic[] = [
  ["The CEO's View Of Performance vs. Possibility", "Chief executives carry the final responsibility for balancing today's results against tomorrow's options.", "How does a CEO protect long-term bets from quarterly pressure?|Which signals tell a CEO the balance has tipped?|How is the trade-off explained to the board?"],
  ["The CFO's View Of Long-Term Value", "Finance leaders translate possibility into numbers and decide which future options the organisation can afford.", "How should long-term options be valued?|When is capital discipline a constraint on possibility?|How do CFOs communicate investment logic?"],
  ["The CHRO's View Of Transformation vs. Capacity", "People leaders often see first when transformation demands exceed human capacity.", "Which early indicators of change fatigue matter most?|How can HR create capacity for change?|What role does HR play in transformation governance?"],
  ["The CTO's View Of Human vs. Machine", "Technology leaders shape how intelligent systems enter the organisation and who stays accountable.", "How do CTOs decide what to automate?|Where must human oversight remain?|How do they build trust in new systems?"],
  ["The Board Chair's View Of Leadership Tensions", "Board chairs ensure that tensions are surfaced, debated and governed rather than hidden.", "Which tensions belong on the board agenda?|How does a chair encourage constructive challenge?|What does good oversight of trade-offs look like?"],
  ["The Founder's View Of Growth And Structure", "Founders feel the tension between entrepreneurial speed and the structure growth eventually requires.", "When does structure become necessary?|How do founders preserve the original spirit?|What should a founder delegate first?"],
  ["The Transformation Officer's View Of Change Capacity", "Transformation leaders orchestrate change while protecting the operations that pay for it.", "How do you sequence change initiatives?|How do you measure organisational capacity?|When should a programme be paused?"],
  ["The Chief Data Officer's View Of Trust", "Data leaders sit where possibility, privacy and accountability meet.", "How do you build trust in data use?|Who decides borderline data cases?|How do you make data ethics practical?"],
  ["The Operations Leader's View Of Resilience", "Operations leaders turn resilience from an idea into redundancy, routines and recovery plans.", "Where is your operation fragile?|How much slack is deliberate?|How fast can you recover from disruption?"],
  ["The Strategy Leader's View Of Possibility", "Strategy leaders keep possibilities visible when daily performance pressure crowds them out.", "How do strategy teams protect exploration?|Which scenarios deserve attention?|How is strategy reviewed against reality?"],
  ["The Middle Manager's View Of Transformation", "Middle managers translate transformation into daily work and absorb much of its pressure.", "What support do middle managers need?|How can they shape, not only deliver, change?|Where do they feel squeezed most?"],
  ["The Emerging Leader's View Of Leadership Tensions", "Emerging leaders meet the three tensions early, often without the authority to resolve them.", "Which tension do emerging leaders face first?|How can they influence without authority?|What do they need from senior leaders?"],
  ["The Investor's View Of Performance And Possibility", "Investors weigh current returns against the credibility of an organisation's future story.", "What makes a long-term story credible to investors?|How do investors judge transformation?|Which metrics build confidence?"],
  ["The Public Leader's View Of Transformation", "Public sector leaders transform institutions under scrutiny and with accountability to citizens.", "How do public leaders balance innovation and accountability?|What creates public trust in change?|How is public value measured?"],
  ["The Academic's View Of Leadership Tensions", "Research offers leaders frameworks for paradox, polarity and decision-making under uncertainty.", "Which research insights are most useful to practitioners?|How can leaders use evidence more often?|Where does research still have gaps?"],
  ["The Ethicist's View Of Human vs. Machine", "Ethical reflection helps leaders decide what machines should do, not only what they can do.", "Which AI uses raise the hardest ethical questions?|How do you build ethics into design?|Who should decide ethical limits?"],
  ["The Entrepreneur's View Of Possibility", "Entrepreneurs live on the possibility side of the tension and know the cost of neglecting performance.", "When must an entrepreneur prioritise performance?|How do you keep exploring once you scale?|What can large companies learn from start-ups?"],
  ["The Family Business Leader's View Of Continuity And Change", "Family businesses navigate tradition, succession and renewal across generations.", "What should be preserved across generations?|How is succession prepared?|How does a family business transform without losing identity?"],
  ["The Innovation Leader's View Of Constraints", "Innovation leaders turn limited resources into focused experiments.", "Which constraints focus innovation?|How do you fund early ideas?|What makes an experiment worth scaling?"],
  ["The Risk Officer's View Of Possibility", "Risk leaders help organisations take the right risks rather than avoid all of them.", "How do you define risk appetite?|What is the cost of excessive caution?|How do risk and strategy work together?"],
  ["The Sustainability Leader's View Of Long-Term Value", "Sustainability leaders connect long-term environmental and social value with present performance.", "Where do sustainability goals conflict with short-term targets?|How do you make commitments credible?|How is long-term risk priced?"],
  ["The Customer Leader's View Of Human vs. Machine", "Customer leaders decide where automation helps customers and where a human touch matters.", "Where do customers want human contact?|How does automation change loyalty?|What builds trust in digital service?"],
  ["The Coach's View Of Self-Leadership", "Executive coaches see how leaders hold tension within themselves before they hold it for others.", "Which inner tensions do leaders struggle with most?|How does reflection improve decisions?|What sustains leaders under pressure?"],
  ["The Security Leader's View Of Digital Trust", "Security leaders protect the trust on which digital transformation depends.", "How do you make security a leadership topic?|What does a strong security culture look like?|How do you prepare for incidents?"],
  ["The Communications Leader's View Of Change", "Communications leaders help organisations explain change honestly and consistently.", "How do you communicate uncertainty?|Which channels do employees trust?|How do you keep messages consistent?"],
  ["The Learning Leader's View Of Capacity", "Learning leaders expand organisational capacity by helping people grow faster than roles change.", "Which skills matter most for the next decade?|How fast can people reskill?|How do you make learning part of work?"],
  ["The Product Leader's View Of Human-Centred Technology", "Product leaders ensure that technology is designed around real human needs.", "How early are users involved?|How do you measure usefulness?|Where should technology stay out of the way?"],
  ["The General Counsel's View Of AI Governance", "Legal leaders help organisations move with emerging AI regulation rather than behind it.", "How should organisations prepare for AI regulation?|Who owns AI accountability?|How do legal and innovation teams collaborate?"],
  ["The International Leader's View Of Global And Local", "Leaders of international organisations balance global consistency with local relevance.", "What should be global and what local?|How do cultural norms affect decisions?|How do you lead across time zones?"],
];

/** Sessions section: discussion guides (no specific sessions are claimed). */
export const sessionGuides: Topic[] = [
  ["Discussion Guide: Performance Under Pressure", "A guide for leadership teams discussing how pressure shapes performance and decision quality.", "Where does pressure improve performance?|Where does it distort decisions?|What would healthier pressure look like?"],
  ["Discussion Guide: Making Room For Possibility", "A guide for creating space for future options inside a performance-driven organisation.", "Which possibilities are being starved?|What could be stopped to make room?|Who champions the future?"],
  ["Discussion Guide: Resilient Strategy", "A guide for testing whether a strategy holds up under several futures.", "Which assumptions are most fragile?|Which moves work in every scenario?|What are the early warning signs?"],
  ["Discussion Guide: Long-Term Value", "A guide for leadership teams reviewing whether decisions build long-term value.", "Which decisions sacrifice the long term?|How is long-term value measured?|How do we explain it to stakeholders?"],
  ["Discussion Guide: Change Without Exhaustion", "A guide for transforming without exhausting people.", "How many changes are running at once?|Which teams are at capacity?|What can be paused?"],
  ["Discussion Guide: Culture In Transformation", "A guide for examining how culture helps or hinders change.", "Which behaviours must change?|What do leaders model?|Where is the old culture still rewarded?"],
  ["Discussion Guide: Adaptability", "A guide for building an organisation that adapts without crisis.", "How fast can we reorganise?|Which structures slow us down?|How do we practise adaptability?"],
  ["Discussion Guide: People First In Change", "A guide for keeping people at the centre of transformation.", "What does this change mean for one employee?|How are concerns heard?|Who are the informal change leaders?"],
  ["Discussion Guide: AI And Accountability", "A guide for clarifying who is accountable when AI supports decisions.", "Which decisions use AI today?|Who is accountable for outcomes?|Where must a human decide?"],
  ["Discussion Guide: Trust In Technology", "A guide for calibrating trust in intelligent systems.", "Where do we over-trust systems?|Where do we ignore useful tools?|How are system limits communicated?"],
  ["Discussion Guide: Governing Innovation", "A guide for boards and executives governing technology-driven innovation.", "How often does the board discuss technology?|Which risks are under-governed?|What competence do we need?"],
  ["Discussion Guide: The Future Of Work", "A guide for anticipating how roles and skills will change.", "Which roles change first?|Which skills grow in value?|How do we support transitions?"],
  ["Discussion Guide: Navigating Tensions As A Team", "A guide for leadership teams to map and manage their key tensions together.", "Which tensions define our agenda?|Where do we disagree?|How will we revisit the balance?"],
  ["Discussion Guide: Decision Quality", "A guide for improving how a leadership team makes important decisions.", "How are decisions prepared?|Where is dissent missing?|How do we learn from outcomes?"],
  ["Discussion Guide: Leading Through Uncertainty", "A guide for leading when the future is genuinely unclear.", "What do we know and not know?|How do we communicate uncertainty?|Which decisions can wait?"],
  ["Discussion Guide: Trust Inside The Organisation", "A guide for assessing and rebuilding internal trust.", "Where has trust eroded?|Which promises do we fail to keep?|How do we rebuild?"],
  ["Discussion Guide: Ethics In Grey Zones", "A guide for discussing decisions where legitimate interests compete.", "Which grey-zone decisions are on the table?|Whose interests are affected?|How do we raise ethical concerns?"],
  ["Discussion Guide: Capacity Planning", "A guide for making change capacity visible and manageable.", "How is time really spent?|Where is capacity hidden?|What should stop?"],
  ["Discussion Guide: Human Skills In A Digital Age", "A guide for valuing the human skills that technology cannot replace.", "Which human skills matter most?|How do we develop them?|Where are they undervalued?"],
  ["Discussion Guide: Stakeholder Tensions", "A guide for balancing the competing expectations of different stakeholders.", "Which stakeholders pull in opposite directions?|Whose voice is missing?|Where can interests align?"],
  ["Discussion Guide: Growth And Structure", "A guide for organisations deciding how much structure growth requires.", "Which processes did not scale?|How do we keep entrepreneurial energy?|When is structure necessary?"],
  ["Discussion Guide: Learning From Failure", "A guide for turning failures into shared organisational learning.", "What was our most valuable failure?|How are lessons shared?|Where are failures hidden?"],
  ["Discussion Guide: Purpose And Performance", "A guide for testing whether purpose shapes real decisions.", "When did purpose last change a decision?|Where is there a gap?|How do we keep purpose specific?"],
  ["Discussion Guide: After The Conference", "A guide for turning conference insights into actions back at work.", "What were the three key insights?|Which apply to our team?|What experiment will we run?"],
];

/** Partners section: industry participation perspectives (no partners are named). */
export const partnerTopics: Topic[] = [
  ["Why Organisations Partner With Leadership Conferences", "Partnering with a leadership conference connects an organisation with leaders who face the same tensions.", "What does your organisation want to learn?|Which conversations do you want to be part of?|How do you measure partnership value?"],
  ["Financial Services And Leadership Tensions", "Financial services leaders navigate performance pressure, regulation and fast technological change.", "Which tension dominates financial services today?|How is AI changing the sector?|What does long-term value mean in finance?"],
  ["Technology Companies And Human vs. Machine", "Technology organisations shape the Human vs. Machine debate and carry responsibility in it.", "How do technology firms build trust?|What accountability do they carry?|How do they support customers' transformations?"],
  ["Consulting And Transformation Capacity", "Advisory organisations help clients transform while protecting their capacity to deliver.", "How can advisors avoid overloading clients?|What makes transformation support effective?|How is impact measured?"],
  ["Healthcare And Life Sciences Leadership", "Healthcare leaders balance performance, innovation and deeply human responsibilities.", "Where does technology help care most?|How is capacity protected in healthcare?|What does possibility look like in life sciences?"],
  ["Industry And Manufacturing Leadership", "Industrial leaders navigate automation, resilience and workforce transformation.", "How is automation changing industrial work?|What makes supply chains resilient?|How are skills developed?"],
  ["Education And Leadership Development", "Educational institutions prepare current and future leaders to navigate tensions.", "What should leadership education focus on?|How can institutions partner with practice?|How is learning sustained?"],
  ["Public Institutions And Leadership Dialogue", "Public institutions take part in leadership dialogue to share and learn practices of transformation.", "What can public and private sectors learn from each other?|How do institutions innovate responsibly?|What makes dialogue productive?"],
  ["Media Partnerships And Leadership Conversations", "Media partners carry leadership conversations to wider audiences.", "Which leadership stories deserve wider attention?|How can complex tensions be communicated?|What makes coverage useful to leaders?"],
  ["Start-Ups And Scale-Ups At Leadership Events", "Young companies bring fresh possibility thinking into conversations with established organisations.", "What can start-ups offer established leaders?|What do they gain?|How can collaboration be structured?"],
  ["Community And Non-Profit Participation", "Non-profit organisations add perspectives on purpose and social value to leadership debates.", "How does purpose shape non-profit leadership?|What can businesses learn?|How can partnerships create social value?"],
  ["Principles For Responsible Partnerships", "Good partnerships rest on shared values, transparency and clear expectations.", "Which values must partners share?|How is independence of content protected?|How are expectations agreed?"],
  ["Measuring Partnership Impact", "Partnership value goes beyond visibility to learning, relationships and shared insight.", "Which outcomes matter most?|How are relationships followed up?|How is learning captured?"],
];

/** Board section: governance articles. */
export const boardTopics: Topic[] = [
  ["The Role Of A Conference Board", "An advisory board helps a conference stay relevant, independent and true to its message.", "What should a conference board oversee?|How does it protect content quality?|How does it reflect its community?"],
  ["Board Diversity And Perspective", "Boards with diverse perspectives see tensions that homogeneous boards miss.", "Which perspectives does your board lack?|How do you build cognitive diversity?|How is dissent encouraged?"],
  ["Board Oversight Of Strategy And Risk", "Effective boards oversee both the strategy and the risks it creates.", "How often is strategy challenged?|Which risks reach the board?|How do boards avoid micromanaging?"],
  ["Board Effectiveness Reviews", "Regular effectiveness reviews help boards improve how they work together.", "When did your board last review itself?|Which practices should change?|How is feedback gathered?"],
];

/** Hall of Fame section: articles on recognising leadership. */
export const hallOfFameTopics: Topic[] = [
  ["What Makes Leadership Worth Recognising", "Recognition is most meaningful when it honours how leaders navigated tension, not only what they achieved.", "Which leadership behaviours deserve recognition?|How do you recognise process, not only outcomes?|Who should decide?"],
  ["Recognising Leadership Under Tension", "The most instructive leadership stories show how difficult trade-offs were handled.", "Which trade-offs reveal leadership quality?|How can recognition teach others?|What makes a story credible?"],
  ["Legacy And Lasting Impact", "Lasting impact is measured by what continues to work after a leader has moved on.", "What outlasts a leader?|How is legacy evaluated fairly?|What role does succession play?"],
  ["Principles For Fair Recognition", "Fair recognition needs transparent criteria, diverse perspectives and independence.", "Which criteria should apply?|How is bias avoided?|How are nominations reviewed?"],
];

/** Gallery & archives section: guidance and policies. */
export const galleryTopics: Topic[] = [
  ["About The LEAD27 Archive", "The archive keeps an official record of LEAD27 editions, separating past events from future announcements.", "What belongs in a conference archive?|How is accuracy ensured?|How can participants use the archive?"],
  ["Edition 2026 Archive Overview", "LEAD27 2026 took place on 19 November 2026 at The Circle, Zurich, Switzerland. Official photography and materials will be added once they are released.", "Which moments from 2026 matter most to you?|How will you share your insights?|What would you like to revisit?"],
  ["Photography And Image Rights", "Conference images are published only with the appropriate rights and consents.", "Who owns event photography?|How is consent handled?|How can images be reused?"],
  ["Requesting Removal Of An Image", "Participants can ask for images showing them to be removed from the gallery.", "Which image concerns you?|How do you contact the team?|How quickly are requests handled?"],
  ["Using Conference Images In The Media", "Media use of conference images requires official materials and correct credit.", "Which images are available to the press?|How should images be credited?|Who approves use?"],
  ["Visual Storytelling Of Leadership Events", "Good event photography captures conversations and tension, not only stages and speakers.", "What makes event images meaningful?|How do images tell a leadership story?|Which moments matter most?"],
  ["Presentation Archive Principles", "Presentations are archived only with the presenter's permission.", "Which materials are shared?|How is permission obtained?|How long are materials available?"],
  ["Accessing Past Materials", "Participants can contact the team about access to official materials from past editions.", "Which materials do you need?|For what purpose?|How do you request access?"],
  ["Preserving Conference Knowledge", "A conference creates knowledge that is worth preserving beyond the event day.", "Which insights should be preserved?|In what formats?|How can the community contribute?"],
];
