// Corporate, business, trust, platform-ecosystem and campaign pages for Lead27 (from the
// "Master Website & Subdomain Architecture - SaaS" brief). Section 6 (Reporting & Engagement
// subdomains) is intentionally excluded. Content is generic and factual: no invented customers,
// people, awards, prices, discounts or certifications. Anything that needs verified facts is
// marked "pending" (noindex) until real details are supplied.
import type { CategoryKey, PageDef, Section } from "./types";
import { corporateDeep } from "./corporate-deep";

type Def = { path: string; title: string; purpose: string; pending?: boolean; hub?: boolean; nav?: string; group?: string };

const PRODUCT =
  "Lead27 is a prospect intelligence platform that helps teams find, understand and reach the right prospects, bringing businesses and contacts from sources such as Google Maps, LinkedIn and IndiaMART into one workspace.";

/* ------------------------------------------------------------------ */
/* Category frameworks                                                 */
/* ------------------------------------------------------------------ */
type Frame = {
  label: string;
  context: string;
  audience: string[];
  how: string[];
  principles: string[];
  faqs: [string, string][];
  next: string;
};

const F: Record<string, Frame> = {
  company: {
    label: "Company",
    context: "The company pages explain who is behind Lead27, how the business is run and how it communicates with the people who rely on it.",
    audience: ["Prospective customers who want to understand the company before they buy", "Partners and vendors evaluating a long-term relationship", "Candidates considering a role at Lead27", "Journalists, analysts and researchers", "Investors and other stakeholders"],
    how: ["Start with the overview on this page to understand the scope of the topic.", "Use the related pages to move between company topics without returning to the menu.", "Where a page refers to records such as people, offices or awards, those details appear only once they are verified.", "Use the contact pages if you need information that is not yet published."],
    principles: ["Publish only verified facts about people, places and achievements", "Keep company information current and remove outdated statements", "Explain decisions in plain language", "Separate marketing claims from documented outcomes", "Make it easy to ask questions and get a direct answer"],
    faqs: [["Why are some details not shown yet?", "Lead27 publishes names, figures, locations and achievements only after they are confirmed. Until then the page explains what will appear and where to ask."], ["How often is this information updated?", "Company pages are reviewed whenever something material changes, such as a new office, a leadership change or a new policy."], ["Who can I contact about this topic?", "Use the contact page and choose the most relevant topic. Media enquiries have their own channel."]],
    next: "Continue to the related company pages below, or contact the team if you need something specific.",
  },
  solutions: {
    label: "Products & Solutions",
    context: PRODUCT,
    audience: ["Sales teams that need a steady flow of qualified prospects", "Founders doing their own outbound prospecting", "Marketing teams building targeted lists", "Agencies that research prospects for clients", "Operations leads who want cleaner, export-ready lead data"],
    how: ["Define who you want to reach: industry, location, company type or keywords.", "Discover matching businesses and contacts from the supported sources.", "Review and enrich the results so each lead has the context you need.", "Organise, score and export leads, or move them into your outreach workflow."],
    principles: ["Describe capabilities accurately, without inflated claims", "Show real examples only with customer permission", "Be clear about what each plan includes", "Make data sources and limits transparent", "Design for teams of every size"],
    faqs: [["Which sources does Lead27 use?", "Lead27 brings together prospect data from sources such as Google Maps, LinkedIn and IndiaMART in one workspace."], ["Is there a free way to try it?", "Plan details, including the Free plan, are on the pricing page."], ["Where can I see customer results?", "Case studies, testimonials and success stories are published only with verified, approved customer information."]],
    next: "See the product features and pricing pages, or contact sales to discuss your use case.",
  },
  learn: {
    label: "Learn",
    context: "The Lead27 learning library brings together articles, guides, research and events about prospecting, lead generation and sales development.",
    audience: ["Sales development representatives sharpening their prospecting", "Founders learning outbound from first principles", "Marketing and growth teams", "Sales leaders building repeatable processes", "Anyone evaluating prospect intelligence tools"],
    how: ["Browse by format: articles, guides, reports, whitepapers, webinars and events.", "Each item states what it covers and who it is for.", "Practical items include steps you can apply straight away.", "New items are announced through the newsletter."],
    principles: ["Teach practical skills, not only product features", "Cite sources for data and research", "Date every publication so readers know how current it is", "Correct errors openly", "Keep promotional content clearly labelled"],
    faqs: [["Is the content free?", "Learning content is free to read unless a page clearly says otherwise."], ["Can I suggest a topic?", "Yes. Use the feedback page to suggest topics you would like covered."], ["How do I hear about new content?", "Subscribe to the newsletter to receive new articles, guides and event announcements."]],
    next: "Explore the other learning formats below, or subscribe to the newsletter for new releases.",
  },
  business: {
    label: "Partners & Business",
    context: "Lead27 works with partners, vendors and affiliates. These pages explain each programme, what it asks of participants and how to apply.",
    audience: ["Agencies and consultants who serve sales and marketing teams", "Technology companies interested in integrations", "Suppliers who want to work with Lead27", "Creators and publishers interested in referrals", "Customers looking for implementation help"],
    how: ["Read the programme overview and eligibility requirements.", "Review the applicable policies and terms.", "Submit an application through the relevant form or contact channel.", "The team reviews each application and replies with next steps."],
    principles: ["Clear, written eligibility criteria", "Fair and consistent review of every application", "No undisclosed fees or hidden conditions", "Ethical conduct from all participants", "Respect for customer data in every partnership"],
    faqs: [["Is there a fee to apply?", "Applying does not require a fee. Any programme-specific commercial terms are shared in writing before you commit."], ["How long does review take?", "Review times depend on the programme and the information provided. The team confirms receipt and next steps."], ["Where are the programme terms?", "Each programme links to its own terms or policy page."]],
    next: "Review the related programme pages, or get in touch through the partner contact page.",
  },
  trust: {
    label: "Trust & Security",
    context: "Customers trust Lead27 with their prospect lists and workflows. The Trust Centre explains how the platform protects that information and the commitments behind it.",
    audience: ["Security and IT teams reviewing Lead27", "Procurement and legal teams", "Data protection officers", "Customers answering their own compliance questions", "Security researchers"],
    how: ["Start at the Trust Centre for an overview.", "Read the specific page for security, privacy, compliance or certifications.", "Request documents that are not public through the contact page.", "Report vulnerabilities through the responsible disclosure page."],
    principles: ["Least-privilege access to customer data", "Encryption of data in transit", "Documented processes for incidents", "Claim only certifications that have actually been awarded", "Respond promptly to security reports"],
    faqs: [["Can I get a security questionnaire completed?", "Contact the team with your questionnaire and the context of your review."], ["Which certifications does Lead27 hold?", "Certifications are listed only once they have been formally awarded. Nothing is claimed in advance."], ["How do I report a vulnerability?", "Follow the responsible disclosure guidelines and use the reporting channel described there."]],
    next: "Continue to the other Trust Centre pages, or contact the team for documents and questionnaires.",
  },
  support: {
    label: "Support & Contact",
    context: "Lead27 support helps customers get set up, solve problems and get more from the platform. These pages route you to the right help as quickly as possible.",
    audience: ["Customers who need help with their account or workspace", "Prospective customers with sales questions", "Partners and journalists looking for the right contact", "Users sharing feedback or reporting a problem", "Anyone looking for office or location information"],
    how: ["Check the help centre and FAQ for a self-service answer.", "If you still need help, choose the contact channel that matches your request.", "Include your account email, what you expected and what happened.", "The team confirms receipt and follows up through the same channel."],
    principles: ["Route every request to someone who can resolve it", "Acknowledge requests promptly", "Keep customers informed until the issue is closed", "Treat complaints as a chance to improve", "Never ask for passwords or payment details by email"],
    faqs: [["What should I include in a request?", "Your account email, a clear description, steps to reproduce the issue and screenshots if they help."], ["Is there a phone line?", "Contact channels are listed on the contact pages. Only published channels are official."], ["How do I escalate an issue?", "Reply to your existing request and ask for escalation, explaining the business impact."]],
    next: "Use the related support and contact pages to find the channel that fits your request.",
  },
  integrity: {
    label: "Speak Up",
    context: "Lead27 provides channels for raising concerns about ethics, workplace conduct and serious organisational issues, with confidentiality and protection from retaliation.",
    audience: ["Employees and contractors", "Partners, vendors and suppliers", "Customers who observe misconduct", "Former employees", "Anyone with a good-faith concern"],
    how: ["Choose the page that best matches your concern.", "Describe what happened, when, and who was involved, as far as you know.", "Submit the report through the channel described, anonymously where supported.", "Reports are reviewed confidentially and handled under a documented process."],
    principles: ["Confidential handling of every report", "No retaliation against good-faith reporters", "Independent and fair review", "Proportionate action based on facts", "Clear communication about outcomes where appropriate"],
    faqs: [["Can I report anonymously?", "Anonymous reporting is available where supported. The anonymous report page explains how it works and its limits."], ["What happens after I report?", "The report is acknowledged, reviewed confidentially and investigated where appropriate."], ["Will I be protected?", "Lead27 does not tolerate retaliation against anyone who raises a concern in good faith."]],
    next: "Choose the reporting page that matches your concern.",
  },
  policies: {
    label: "Legal",
    context: "The Lead27 legal centre collects the agreements, policies and notices that govern use of the website and the platform.",
    audience: ["Customers and users of the platform", "Procurement and legal teams", "Data protection officers", "Website visitors", "Partners and vendors"],
    how: ["Find the document you need in the legal centre.", "Check the effective date at the top of each document.", "Contact the team if you have a question about a specific clause.", "Signed agreements take precedence over general website documents where they differ."],
    principles: ["Plain-language summaries alongside formal terms", "Clear effective dates and change notices", "Consistency between policies and practice", "Compliance with applicable law", "Easy access to every current document"],
    faqs: [["When do changes take effect?", "Each document shows its effective date. Material changes are announced before they apply."], ["Is this legal advice?", "No. These documents describe Lead27's terms and practices. Seek your own advice where needed."], ["Who do I contact about a legal question?", "Use the contact page and select the legal or privacy topic."]],
    next: "Browse the other legal documents below, or contact the team with a specific question.",
  },
  platform: {
    label: "Platform Ecosystem",
    context: "Lead27 is designed as an ecosystem of dedicated services, each on its own subdomain, so that customers, partners and developers can go straight to the area they need.",
    audience: ["Customers managing their workspace and subscription", "Partners, resellers and affiliates", "Developers building integrations", "Learners and community members", "Stakeholders looking for company information"],
    how: ["Each service has a dedicated subdomain with a single, clear purpose.", "One Lead27 account is designed to give access to every service you are entitled to.", "Services link to each other where a task spans more than one area.", "Availability of each service is announced on the status page and in the changelog."],
    principles: ["One purpose per service", "Single sign-on across the ecosystem", "Consistent design and navigation", "Security and privacy by design", "Clear announcements when services launch or change"],
    faqs: [["Is this service live?", "Services are announced as they launch. This page describes the service and its intended purpose."], ["Do I need a separate account?", "The ecosystem is designed around a single Lead27 account."], ["Where can I check service availability?", "The status service shows availability, incidents and scheduled maintenance."]],
    next: "Explore the other services in the Lead27 ecosystem below.",
  },
  deals: {
    label: "Live Deals",
    context: "Lead27 runs seasonal and targeted campaigns. Each campaign page explains the campaign. Offer details appear only when a campaign is actually live.",
    audience: ["Teams planning a Lead27 subscription", "Startups and small businesses watching their budget", "Existing customers considering an upgrade", "Agencies managing several workspaces", "Newsletter subscribers"],
    how: ["When a campaign is live, this page shows the offer, eligibility and exact dates.", "Every offer states which plans it applies to and any limits.", "Offers apply only during the published campaign period.", "Subscribe to the newsletter to hear when campaigns open."],
    principles: ["No fake countdowns or invented scarcity", "Prices and discounts shown only when confirmed", "Clear eligibility and end dates", "Renewal terms stated up front", "Honour every published offer"],
    faqs: [["Is this offer active now?", "No offer is active unless this page shows confirmed offer details and dates."], ["Can offers be combined?", "Each live campaign states whether it can be combined with other offers."], ["What happens at renewal?", "Live campaigns state the renewal price and terms before you buy."]],
    next: "Check current pricing, or subscribe to the newsletter to hear when this campaign opens.",
  },
};

/* ------------------------------------------------------------------ */
/* Page definitions (from the architecture brief)                      */
/* ------------------------------------------------------------------ */
const company: Def[] = [
  { path: "/about/our-story", title: "Our Story", purpose: "Explains the company's history, founding journey, milestones, challenges, achievements and evolution, helping visitors understand how the organization developed and its long term direction.", pending: true },
  { path: "/about/mission-and-vision", title: "Mission & Vision", purpose: "Presents the company's mission, vision and long term objectives, explaining its purpose, future direction and the principles guiding its business and organizational growth." },
  { path: "/about/our-values", title: "Our Values", purpose: "Describes the company's core values, professional principles, ethical standards and organizational culture that guide employees, business decisions and stakeholder relationships." },
  { path: "/about/leadership", title: "Leadership", purpose: "Introduces founders, executives, directors and senior management through professional biographies, relevant experience, roles and leadership responsibilities.", pending: true },
  { path: "/about/our-team", title: "Our Team", purpose: "Showcases company employees, departments and teams, providing approved team profiles, professional roles, expertise and organizational capabilities.", pending: true },
  { path: "/about/locations", title: "Locations", purpose: "Displays company offices, regional operations, addresses, maps, contact details and relevant location information for customers, partners and visitors.", pending: true },
  { path: "/about/awards-and-recognition", title: "Awards & Recognition", purpose: "Showcases verified awards, certifications, achievements, recognition and professional accomplishments received by the organization.", pending: true },
  { path: "/careers", title: "Careers", purpose: "Publishes job vacancies, career opportunities, company culture, employee benefits and recruitment information." },
  { path: "/news", title: "News", purpose: "Publishes company announcements, business developments, product announcements, partnerships, milestones and official news." },
  { path: "/media-and-press-kit", title: "Media & Press Kit", purpose: "Provides press releases, approved brand assets, company information, media kits and resources for journalists and media professionals." },
  { path: "/investors", title: "Investors", purpose: "Provides investor information, financial updates, corporate announcements, presentations and relevant investor related materials.", pending: true },
  { path: "/sustainability", title: "Sustainability", purpose: "Presents sustainability initiatives, environmental commitments, responsible business practices and relevant sustainability information." },
  { path: "/esg", title: "ESG", purpose: "Presents environmental, social and governance initiatives, commitments, policies and relevant ESG information." },
  { path: "/corporate-social-responsibility", title: "Corporate Social Responsibility", purpose: "Showcases corporate social responsibility initiatives, community engagement, charitable activities and social contribution programs." },
  { path: "/corporate-governance", title: "Corporate Governance", purpose: "Explains corporate governance frameworks, oversight, organizational accountability, decision making and governance policies." },
];

const solutions: Def[] = [
  { path: "/products", title: "Products", purpose: "Showcases the company's software, digital products, platforms and other product offerings, including product features, use cases, pricing and relevant enquiry options." },
  { path: "/services", title: "Services", purpose: "Presents professional services, consulting, development, implementation, support and other service offerings, explaining scope, capabilities and business value." },
  { path: "/solutions", title: "Solutions", purpose: "Presents business and technology solutions designed to address specific customer problems, business requirements, operational challenges and use cases.", hub: true },
  { path: "/industries", title: "Industries", purpose: "Showcases the industries and market segments served, including relevant industry challenges, products, services, workflows and solutions." },
  { path: "/customers", title: "Customers", purpose: "Showcases customer segments, customer relationships and approved customer references, helping prospective customers understand the organization's experience." },
  { path: "/case-studies", title: "Case Studies", purpose: "Presents detailed customer case studies documenting challenges, implementation approaches, solutions, project execution and verified outcomes.", pending: true },
  { path: "/testimonials", title: "Testimonials", purpose: "Displays authorized customer testimonials, reviews, feedback and recommendations that provide insights into customer experiences and service quality.", pending: true },
  { path: "/success-stories", title: "Success Stories", purpose: "Highlights customer success, implementations, business improvements and documented project outcomes through customer stories and supporting content.", pending: true },
];

const learn: Def[] = [
  { path: "/blog", title: "Blog", purpose: "Publishes articles, educational content, tutorials, product updates, industry news and informational content to engage visitors and support organic search visibility." },
  { path: "/guides", title: "Guides", purpose: "Provides practical guides, tutorials, checklists, instructions and educational resources to help visitors understand and implement relevant solutions." },
  { path: "/reports", title: "Reports", purpose: "Publishes research reports, industry studies, market analysis, survey findings and other analytical publications." },
  { path: "/whitepapers", title: "Whitepapers", purpose: "Provides detailed technical, business, strategic and educational whitepapers addressing specific topics, technologies and challenges." },
  { path: "/webinars", title: "Webinars", purpose: "Promotes and hosts webinars, online presentations, educational sessions, product demonstrations and expert discussions." },
  { path: "/events", title: "Events", purpose: "Promotes conferences, workshops, seminars, exhibitions, networking activities and other online or offline events." },
];

const business: Def[] = [
  { path: "/partners-and-sponsors/find-a-partner", title: "Find A Partner", purpose: "Helps customers discover and locate suitable partners based on location, industry, expertise, services and relevant business capabilities.", pending: true },
  { path: "/vendors", title: "Vendors", purpose: "Introduces the vendor ecosystem, supplier requirements, vendor registration process, policies and procurement related information.", hub: true },
  { path: "/vendors/become-a-vendor", title: "Become A Vendor", purpose: "Allows prospective vendors to register, submit business details, documents, qualifications and relevant information for vendor onboarding." },
  { path: "/vendors/vendor-requirements", title: "Vendor Requirements", purpose: "Explains vendor eligibility, qualifications, documentation, compliance requirements and onboarding conditions." },
  { path: "/vendors/vendor-policies", title: "Vendor Policies", purpose: "Publishes vendor policies, supplier standards, purchasing conditions, ethical requirements and other vendor related guidelines." },
  { path: "/affiliate-program", title: "Affiliate Program", purpose: "Introduces the affiliate program, referral opportunities, commission structures, eligibility requirements and promotional methods." },
  { path: "/affiliate-program/join-the-affiliate-program", title: "Join The Affiliate Program", purpose: "Provides an affiliate registration form for prospective affiliates to submit applications, contact details and promotional channel information." },
  { path: "/affiliate-program/affiliate-terms", title: "Affiliate Terms", purpose: "Defines affiliate program conditions, commission rules, referral requirements, promotional restrictions and other applicable program terms." },
];

const trust: Def[] = [
  { path: "/trust-centre", title: "Trust Centre", purpose: "Provides centralized trust information covering security, privacy, compliance, certifications, responsible disclosure and relevant organizational policies.", hub: true },
  { path: "/trust-centre/security", title: "Security", purpose: "Explains security practices, infrastructure safeguards, access controls, monitoring, security processes and other relevant security measures." },
  { path: "/trust-centre/privacy-at-lead27", title: "Privacy At Lead27", purpose: "Explains privacy practices, personal information handling, data protection measures and relevant privacy related information." },
  { path: "/trust-centre/compliance", title: "Compliance", purpose: "Presents compliance programs, regulatory obligations, standards, policies and verified compliance related information." },
  { path: "/trust-centre/certifications", title: "Certifications", purpose: "Displays verified certifications, accredited standards, professional credentials and other relevant organizational certifications.", pending: true },
  { path: "/trust-centre/responsible-disclosure", title: "Responsible Disclosure", purpose: "Provides guidelines and reporting channels for security researchers and others reporting potential vulnerabilities responsibly." },
];

const support: Def[] = [
  { path: "/support-and-contact", title: "Support", purpose: "Directs visitors to support services, help resources, support channels, ticketing systems and customer assistance.", hub: true },
  { path: "/support-and-contact/help-centre", title: "Help Centre", purpose: "Provides searchable help articles, troubleshooting instructions, tutorials, user guides and self service assistance." },
  { path: "/support-and-contact/support-faq", title: "Support FAQ", purpose: "Provides answers to frequently asked questions relating to products, services, billing, accounts, operations and customer support." },
  { path: "/support-and-contact/contact-support", title: "Contact Support", purpose: "Provides support contact channels, support request forms, escalation information and relevant assistance procedures." },
  { path: "/support-and-contact/contact-sales", title: "Contact Sales", purpose: "Collects sales enquiries, consultation requests, quotation requests, product enquiries and prospective customer information." },
  { path: "/support-and-contact/media-contact", title: "Media Contact", purpose: "Provides contact information and enquiry channels for journalists, media professionals, publishers and communications representatives." },
  { path: "/support-and-contact/partner-enquiries", title: "Partner Enquiries", purpose: "Collects partnership enquiries, collaboration proposals and relevant business information from prospective partners." },
  { path: "/support-and-contact/office-locations", title: "Office Locations", purpose: "Provides office addresses, location information, maps, business hours and location specific contact information.", pending: true },
  { path: "/support-and-contact/feedback", title: "Feedback", purpose: "Collects suggestions, product ideas, customer experiences, improvement requests and general stakeholder feedback." },
  { path: "/support-and-contact/complaints", title: "Complaints", purpose: "Provides a formal channel for submitting complaints relating to services, business activities, operational issues or customer experiences." },
];

const integrity: Def[] = [
  { path: "/speak-up", title: "Speak Up", purpose: "Provides confidential reporting channels for ethical concerns, misconduct, workplace issues, fraud and serious organizational concerns.", hub: true },
  { path: "/speak-up/anonymous-reporting", title: "Anonymous Reporting", purpose: "Allows individuals to submit eligible reports anonymously where supported, with information about confidentiality and reporting procedures." },
  { path: "/speak-up/ethics-concerns", title: "Ethics Concerns", purpose: "Provides reporting information and channels for ethical concerns, fraud, bribery, conflicts of interest and policy violations." },
  { path: "/speak-up/workplace-concerns", title: "Workplace Concerns", purpose: "Provides reporting channels for workplace concerns, harassment, discrimination, inappropriate behavior and other workplace misconduct." },
  { path: "/speak-up/whistleblower-policy", title: "Whistleblower Policy", purpose: "Explains whistleblower reporting procedures, confidentiality, applicable protections and channels for reporting serious organizational concerns." },
];

const policies: Def[] = [
  { path: "/legal-centre", title: "Legal Centre", purpose: "Centralizes legal documents, agreements, notices, policies, disclaimers and other official legal information.", hub: true },
  { path: "/legal-centre/terms-and-conditions", title: "Terms & Conditions", purpose: "Publishes the terms and conditions governing website access, product usage, service usage and relevant contractual relationships." },
  { path: "/legal-centre/privacy-policy", title: "Privacy Policy", purpose: "Publishes the official privacy policy describing data collection, processing, usage, storage, sharing and relevant privacy rights." },
  { path: "/legal-centre/cookie-policy", title: "Cookie Policy", purpose: "Explains cookie usage, tracking technologies, cookie preferences, applicable consent mechanisms and cookie management options." },
  { path: "/legal-centre/accessibility-statement", title: "Accessibility Statement", purpose: "Describes accessibility commitments, accessibility information, available features and channels for reporting accessibility problems." },
  { path: "/legal-centre/legal-notices", title: "Legal Notices", purpose: "Publishes official legal notices, copyright statements, intellectual property notices and other relevant legal disclosures." },
  { path: "/legal-centre/disclaimer", title: "Disclaimer", purpose: "Provides disclaimers covering website information, content, third party information, applicable limitations and relevant liability statements." },
  { path: "/legal-centre/licenses", title: "Licenses", purpose: "Provides software licensing information, third party software notices, open source disclosures and relevant licensing documentation." },
  { path: "/legal-centre/data-processing-agreement", title: "Data Processing Agreement", purpose: "Provides Data Processing Agreements and related contractual information covering data processing responsibilities and relevant protection requirements." },
];

const slugOf = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sub = (name: string, title: string, group: string, purpose: string): Def => ({ path: `/platform-ecosystem/${slugOf(title)}`, title, purpose, nav: `${name}.lead27.com`, group });
const platform: Def[] = [
  { path: "/platform-ecosystem", title: "Platform Ecosystem", purpose: "Introduces every Lead27 service subdomain across the customer, business, technology and corporate ecosystems, explaining the purpose of each service.", hub: true },
  sub("account", "Account", "Customer Ecosystem", "Provides centralized account management, user registration, login, profile management, authentication settings, password recovery, account security and identity related functionality."),
  sub("portal", "Customer Portal", "Customer Ecosystem", "Provides customers with a centralized dashboard to access products, services, subscriptions, projects, documents, account information, activity, notifications and customer workflows."),
  sub("support", "Support Desk", "Customer Ecosystem", "Manages customer support tickets, technical issues, assistance requests, communication history, attachments, escalations, ticket status and support workflows."),
  sub("community", "Community", "Customer Ecosystem", "Connects customers and users through discussion forums, networking, knowledge sharing, questions, answers, groups and community activities."),
  sub("academy", "Academy", "Customer Ecosystem", "Provides courses, tutorials, training programs, assessments, certifications, learning materials and learner progress management."),
  sub("billing", "Billing", "Customer Ecosystem", "Manages customer subscriptions, invoices, payments, refunds, renewals, billing history, financial documents and payment related activities."),
  sub("onboarding", "Onboarding", "Customer Ecosystem", "Guides customers through registration, account setup, configuration, onboarding checklists, activation workflows and relevant setup assistance."),
  sub("feedback", "Feedback Hub", "Customer Ecosystem", "Collects product feedback, feature requests, suggestions, improvement ideas, customer experiences and other structured stakeholder input."),
  sub("partners", "Partner Portal", "Business Ecosystem", "Manages strategic partners, partnership applications, partner onboarding, profiles, collaboration programs, communication, resources and partner workflows."),
  sub("vendors", "Vendor Portal", "Business Ecosystem", "Manages vendor registration, supplier profiles, onboarding, document collection, qualification, approvals and supplier related records."),
  sub("affiliates", "Affiliate Portal", "Business Ecosystem", "Manages affiliate registration, referral links, conversion tracking, commission calculation, payout information, campaigns and affiliate reporting."),
  sub("resellers", "Reseller Portal", "Business Ecosystem", "Manages reseller registrations, reseller profiles, sales opportunities, pricing arrangements, distribution activities, performance and communication."),
  sub("marketplace", "Marketplace", "Business Ecosystem", "Showcases third party applications, products, services, integrations, extensions and other complementary offerings for customers and users."),
  sub("procurement", "Procurement", "Business Ecosystem", "Manages purchasing requests, purchase orders, supplier selection, approvals, procurement records, purchasing workflows and supplier transactions."),
  sub("developers", "Developers", "Technology Ecosystem", "Provides developer resources, SDKs, technical tools, integration resources, API access information and implementation guidance for application developers."),
  sub("docs", "Documentation", "Technology Ecosystem", "Hosts technical documentation, user guides, installation instructions, configuration procedures, API references, tutorials and troubleshooting information."),
  sub("api", "API", "Technology Ecosystem", "Provides programmatic access to services, application endpoints, integrations, data exchange functionality, authentication and API documentation."),
  sub("status", "System Status", "Technology Ecosystem", "Displays service availability, operational incidents, outages, scheduled maintenance, service health and incident resolution updates."),
  sub("integrations", "Integrations", "Technology Ecosystem", "Provides information about integrations, supported applications, third party connectivity, integration setup and connected application management."),
  sub("sandbox", "Sandbox", "Technology Ecosystem", "Provides isolated testing environments for developers, integrations, APIs, configuration changes and application workflows without affecting production systems."),
  sub("labs", "Labs", "Technology Ecosystem", "Showcases experimental products, beta features, prototypes, research initiatives, innovative technologies and early access functionality."),
  sub("changelog", "Changelog", "Technology Ecosystem", "Publishes product releases, new features, bug fixes, improvements, technical changes, updates and release history."),
  sub("careers", "Careers Portal", "Corporate Ecosystem", "Publishes job vacancies, career opportunities, recruitment information, company culture, candidate applications and career development information."),
  sub("trust", "Trust Portal", "Corporate Ecosystem", "Provides centralized security, privacy, compliance, data protection, certification, governance and trust related information for customers and stakeholders."),
  sub("media", "Media Portal", "Corporate Ecosystem", "Provides media resources, press releases, approved company information, logos, media kits, images and communications resources."),
  sub("investors", "Investor Portal", "Corporate Ecosystem", "Provides investor information, financial reports, corporate announcements, presentations, governance documents and relevant investor resources."),
  sub("sustainability", "Sustainability Portal", "Corporate Ecosystem", "Presents sustainability initiatives, environmental commitments, responsible business practices, sustainability activities and relevant progress information."),
];

const deal = (slug: string, title: string, purpose: string): Def => ({ path: `/live-deals/${slugOf(title)}`, title, purpose, pending: true });
const deals: Def[] = [
  { path: "/live-deals", title: "Live Deals", purpose: "Lists every Lead27 seasonal and targeted campaign, with offer details, eligibility, dates and terms published when each campaign is live.", hub: true },
  deal("black-friday", "Black Friday", "Promotes Black Friday offers, discounted subscriptions, software packages, campaign pricing and special purchasing opportunities."),
  deal("cyber-monday", "Cyber Monday", "Promotes Cyber Monday digital product offers, SaaS packages, software bundles and technology related promotional campaigns."),
  deal("11-11-singles-day", "11.11 Singles' Day", "Runs 11.11 Singles' Day promotions offering special packages, discounts, software deals and limited campaign offers."),
  deal("christmas", "Christmas", "Promotes Christmas seasonal offers, software packages, subscription discounts and holiday themed purchasing opportunities."),
  deal("new-year", "New Year", "Promotes New Year offers, digital tools, business packages and special subscription deals for individuals and businesses."),
  deal("boxing-day", "Boxing Day", "Runs Boxing Day campaigns featuring discounted software packages, digital products, subscriptions and promotional offers."),
  deal("year-end-clearance", "Year-End Clearance", "Promotes year end clearance offers, special packages, discounted subscriptions and limited period purchasing opportunities."),
  deal("easter", "Easter", "Runs Easter seasonal promotional campaigns offering discounts, packages, software deals and special purchasing opportunities."),
  deal("valentines-day", "Valentine's Day", "Promotes Valentine's Day offers, special packages, discounts and themed promotional campaigns for software and digital products."),
  deal("summer-sale", "Summer Sale", "Runs summer promotional campaigns featuring discounted software, digital packages, subscriptions and special offers."),
  deal("back-to-business", "Back To Business", "Targets startups, businesses and professionals with offers designed to support productivity, operations, growth and business improvement."),
  deal("spring-sale", "Spring Sale", "Promotes spring seasonal offers, discounted subscriptions, software bundles and limited period promotional packages."),
  deal("anniversary", "Anniversary", "Celebrates company or product anniversaries through special discounts, software bundles, subscription offers and customer promotions."),
  deal("founders-day", "Founders' Day", "Runs founder themed promotional campaigns combining company storytelling, special offers, software packages and campaign pricing."),
  deal("flash-sale", "Flash Sale", "Promotes short duration offers, limited time pricing, special packages and selected digital products through time limited campaigns."),
  deal("lifetime-deal", "Lifetime Deal", "Promotes lifetime access offers for selected products or packages, clearly defining access conditions, limitations, pricing and support terms."),
  deal("startup-small-business", "Startup & Small Business", "Targets startups and small businesses with affordable software packages, discounts, business tools and promotional subscription offers."),
  deal("world-productivity-day", "World Productivity Day", "Promotes productivity software, automation tools, workflow solutions and digital packages connected to productivity improvement."),
  deal("halloween", "Halloween", "Runs Halloween themed promotional campaigns offering discounts, software bundles, special pricing and seasonal deals."),
  deal("secret-deal", "Secret Deal", "Provides exclusive, invitation based, referral based or targeted offers with special pricing and access conditions."),
];

/* ------------------------------------------------------------------ */
/* Generator                                                           */
/* ------------------------------------------------------------------ */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// "Explains security practices, access controls and monitoring." -> ["Security practices", "Access controls", "Monitoring"]
function items(purpose: string): string[] {
  const body = purpose.replace(/\.$/, "").replace(/^[A-Z][a-z]+s\s+(?:the\s+)?/, "");
  const head = body.split(/\s+(?:for|to|that|through|helping|including|with|based on|relating to|covering|designed to|addressing|connected to|without)\s+/)[0];
  return head
    .split(/,\s*|\s+and\s+/)
    .map((x) => x.trim().replace(/^(?:the|company's|customer|relevant|other)\s+/i, ""))
    .map((x) => x.replace(/^and\s+/i, ""))
    .filter((x) => x.length > 2 && !/^(explaining|providing)\b/i.test(x))
    .slice(0, 8)
    .map(cap);
}

const rot = <T,>(a: T[], n: number) => a.map((_, k) => a[(k + n) % a.length]);

function build(defs: Def[], category: CategoryKey, key: keyof typeof F): PageDef[] {
  const fw = F[key];
  const paths = defs.map((d) => d.path);
  return defs.map((d, i) => {
    const list = items(d.purpose);
    const t = d.title.toLowerCase();
    const host = d.nav ? ` It is designed to be served at ${d.nav}${d.group ? ` as part of the ${d.group}` : ""}.` : "";
    const verify = d.pending
      ? `Some of what belongs on this page depends on verified records, such as names, figures, dates or offer terms. Lead27 publishes those details only once they are confirmed, so this page currently explains what will appear here and how to ask about it.`
      : `This page describes the ${t} area and the standards Lead27 applies to it. Where a specific record, document or figure is needed, Lead27 shares it once it is confirmed rather than estimating it.`;
    const sections: Section[] = [
      { heading: "Overview", body: [`${d.title}: ${d.purpose}${host}`, fw.context, `This page is part of the ${fw.label} section of the Lead27 website.`] },
      { heading: "What You Will Find Here", body: [`The ${t} page covers the following:`], bullets: list.length >= 3 ? list : rot(fw.principles, i).slice(0, 4) },
      ...(corporateDeep[d.path] ?? []),
      { heading: "Who This Is For", body: [`${d.title} is written for several audiences:`], bullets: rot(fw.audience, i).slice(0, 4) },
      { heading: "How It Works", body: [`A simple process applies to ${t}:`], bullets: fw.how },
      { heading: "Our Principles", body: [`Lead27 follows these principles across ${fw.label.toLowerCase()}:`], bullets: rot(fw.principles, i) },
      { heading: "What We Publish And When", body: [verify, "If you need information that is not shown here, contact the team and explain what you are looking for. Requests are answered directly rather than with generic material."] },
      { heading: "Frequently Asked Questions", body: rot(fw.faqs, i).map(([q, a]) => `${q} ${a}`) },
      { heading: "Next Steps", body: [fw.next, "You can also use the site search in the header, or browse the full site map."] },
      { heading: "Key Takeaways", body: [`${d.title} at Lead27 in brief:`], bullets: [cap(d.purpose.split(",")[0].replace(/\.$/, "")), rot(fw.principles, i)[0], d.pending ? "Details appear only once they are verified" : "Information is kept current and accurate", fw.next.split(",")[0]] },
    ];
    return {
      path: d.path,
      category,
      title: d.title,
      description: d.purpose.slice(0, 158),
      eyebrow: d.nav ?? fw.label,
      intro: d.purpose,
      sections,
      status: d.pending ? "pending" : "editorial",
      related: [paths[(i + 1) % paths.length], paths[(i + 2) % paths.length], paths[(i + 3) % paths.length]].filter((p) => p !== d.path),
      kind: d.hub ? "hub" : "article",
    } satisfies PageDef;
  });
}

export const corporatePages: PageDef[] = [
  ...build(company, "company", "company"),
  ...build(solutions, "solutions", "solutions"),
  ...build(learn, "learn", "learn"),
  ...build(business, "business", "business"),
  ...build(trust, "trust", "trust"),
  ...build(support, "support", "support"),
  ...build(integrity, "integrity", "integrity"),
  ...build(policies, "policies", "policies"),
  ...build(platform, "platform", "platform"),
  ...build(deals, "deals", "deals"),
];

/* Navigation groups for the header and footer (every new page). */
const link = (d: Def) => ({ label: d.title, href: d.path });
export const corporateNav = [
  { label: "Company", href: "/about", children: [{ label: "About", href: "/about" }, { label: "Recognition", href: "/recognition" }, ...company.map(link)] },
  { label: "Solutions", href: "/solutions", children: [...solutions.map(link), ...learn.map(link), { label: "Resources & Conference Guides", href: "/resources-and-conference-guides" }, { label: "Blog & Leadership Insights", href: "/blog-and-leadership-insights" }] },
  { label: "Business", href: "/vendors", children: [{ label: "Partners & Sponsors", href: "/partners-and-sponsors" }, { label: "Become A Partner", href: "/partners-and-sponsors/become-a-partner" }, ...business.map(link)] },
  { label: "Support", href: "/support-and-contact", children: [{ label: "Contact", href: "/contact" }, ...support.map(link), ...trust.map(link), ...integrity.map(link), ...policies.map(link)] },
  { label: "Platform", href: "/platform-ecosystem", children: platform.map(link) },
  { label: "Deals", href: "/live-deals", children: deals.map(link) },
];
