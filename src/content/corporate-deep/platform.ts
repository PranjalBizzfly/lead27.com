import type { Section } from "../types";

export const platformDeep: Record<string, Section[]> = {
  "/platform-ecosystem": [
    {
      heading: "How The Lead27 Service Map Fits Together",
      body: [
        "Lead27 is planned as one core workspace surrounded by a set of focused service subdomains. The workspace is where prospects from Google Maps, LinkedIn and IndiaMART are gathered, scored and organised. Each subdomain is designed to handle one supporting job, such as billing, documentation or service status, so that no single area becomes crowded.",
        "None of the subdomains described in this section should be read as live. Each page explains the intended purpose of a service so that customers and partners can understand the plan before it arrives.",
      ],
      bullets: [
        "Customer-facing services: account, portal, support, billing and onboarding",
        "Learning and community services: academy, community and feedback",
        "Commercial ecosystem services: partners, affiliates, resellers, vendors, marketplace and procurement",
        "Technical services: developers, docs, API, sandbox, integrations, status, labs and changelog",
        "Company services: careers, trust, media, investors and sustainability",
      ],
    },
    {
      heading: "Why Separate Subdomains Instead Of One Large Site",
      body: [
        "Separating services keeps each area easier to maintain and easier to find. A finance contact looking for an invoice should not need to navigate developer documentation, and an engineer checking service health should not land on a marketing page.",
        "Separation also allows each service to follow its own update rhythm. Status information may change minute to minute, while trust documentation changes rarely and deliberately.",
      ],
    },
    {
      heading: "Choosing Where To Start",
      body: [
        "Most new users will only need the core workspace, the account area and the onboarding guides. Teams that plan to connect Lead27 to other systems will spend more time in the developer, docs and API areas. Commercial partners will start from the partner programme pages.",
      ],
      bullets: [
        "Evaluating Lead27 for your team: start with onboarding and the academy",
        "Managing a subscription: start with account and billing",
        "Building a connection to your own tools: start with developers and docs",
        "Exploring a commercial relationship: start with partners",
      ],
    },
    {
      heading: "How This Map Will Evolve",
      body: [
        "The list of planned services may change as Lead27 learns what customers actually need. Services may be merged, renamed or deferred. When a service becomes available, its page will be updated to say so plainly, and the changelog is intended to record that change.",
      ],
    },
  ],

  "/platform-ecosystem/account": [
    {
      heading: "What The Account Area Is Designed To Manage",
      body: [
        "The account service is planned as the single place where a Lead27 user manages identity and settings. It is intended to sit outside the day-to-day prospecting workspace so that sensitive changes, such as updating a sign-in email, are made in a deliberate, separate context.",
      ],
      bullets: [
        "Personal profile details and contact email",
        "Sign-in and security settings",
        "Workspace membership and the roles you hold",
        "Notification preferences for lead updates and reports",
        "Links to your current plan, whether Free, Growth or Scale",
      ],
    },
    {
      heading: "Keeping An Account Secure",
      body: [
        "Lead data is commercially valuable, so account hygiene matters. The account area is designed to make good practice straightforward rather than optional.",
      ],
      bullets: [
        "Use a work email address that your organisation controls",
        "Use a unique password that is not shared with other tools",
        "Review who has access to your workspace each quarter",
        "Remove access promptly when a colleague changes role or leaves",
        "Check recent sign-in activity if anything looks unusual",
      ],
    },
    {
      heading: "Personal Settings Versus Workspace Settings",
      body: [
        "A common source of confusion is the difference between settings that apply to you and settings that apply to the whole team. The account area is intended to label these clearly. Your notification choices affect only you, while decisions about exports, scoring preferences or membership are expected to sit with workspace administrators.",
      ],
    },
    {
      heading: "When You Leave Or Close An Account",
      body: [
        "The account area is also planned to handle the end of a relationship. Before closing an account, export any organised leads you need to keep and confirm that ownership of shared workspace data has been transferred to a colleague. Lead27 intends to explain clearly what happens to data after closure, in line with its published privacy commitments.",
      ],
    },
  ],

  "/platform-ecosystem/customer-portal": [
    {
      heading: "The Portal As A Customer Home Base",
      body: [
        "The portal is planned as a hub that brings together the customer-facing services around the core workspace. Rather than bookmarking separate pages for billing, support and learning, a customer would start from the portal and move outward.",
        "It is not intended to replace the prospecting workspace itself. Searching for businesses, reviewing AI lead scores and preparing exports will continue to happen in the workspace.",
      ],
    },
    {
      heading: "What The Portal Is Designed To Bring Together",
      body: [],
      bullets: [
        "A summary of your plan and usage at a glance",
        "Open support requests and their current state",
        "Recommended academy lessons based on how you use Lead27",
        "Recent product changes that may affect your workflow",
        "Shortcuts to account, billing and onboarding areas",
      ],
    },
    {
      heading: "Who Benefits Most From The Portal",
      body: [
        "The portal is likely to be most useful for workspace owners and team leads who look after several concerns at once. A sales manager may want to see whether a support request has moved, whether a new feature has been released and whether the team is approaching plan limits, all in one visit.",
      ],
      bullets: [
        "Workspace owners responsible for plan and access decisions",
        "Team leads coordinating several prospecting users",
        "Operations staff who handle support and finance tasks",
        "Agencies managing prospecting on behalf of clients",
      ],
    },
    {
      heading: "Designing For Quick Visits",
      body: [
        "The portal is intended for short, frequent check-ins rather than long sessions. Information should be summarised with clear links to the full detail elsewhere, so that a customer can confirm everything is in order within a minute or two.",
      ],
    },
  ],

  "/platform-ecosystem/support-desk": [
    {
      heading: "What The Support Service Is Designed To Handle",
      body: [
        "The support subdomain is planned as the place to ask for help when something in Lead27 is not working as expected or is unclear. It is intended to combine self-service answers with a route to a person when self-service is not enough.",
      ],
      bullets: [
        "Questions about finding prospects from Google Maps, LinkedIn or IndiaMART",
        "Unexpected results in AI lead scoring or enrichment",
        "Problems exporting organised leads",
        "Account access and plan questions",
        "Reports of possible bugs",
      ],
    },
    {
      heading: "Writing A Support Request That Gets Resolved Quickly",
      body: [
        "The fastest resolutions come from clear, specific requests. Before contacting support, gather the details that allow someone to reproduce what you saw.",
      ],
      bullets: [
        "Describe what you were trying to do and what happened instead",
        "Note the search terms, filters or lead list involved",
        "Include the approximate time the issue occurred",
        "Attach a screenshot with any sensitive contact details hidden",
        "Say whether the issue affects one user or the whole team",
      ],
    },
    {
      heading: "Checking Status Before Raising A Request",
      body: [
        "If several features stop working at once, the cause may be a wider service issue rather than something specific to your account. The planned status page is the right first stop in that situation, and support is designed to link to it when an incident is already known.",
      ],
    },
    {
      heading: "How Requests Are Expected To Progress",
      body: [
        "Support requests are intended to move through simple, visible stages: received, under investigation, waiting on you, and resolved. Keeping replies in a single thread helps preserve context. Where an issue reveals a gap in documentation, the answer is intended to feed back into the docs and academy so that the next customer can find it without asking.",
      ],
    },
  ],

  "/platform-ecosystem/community": [
    {
      heading: "A Space For Practitioners To Learn From Each Other",
      body: [
        "The community service is planned as a discussion space for people who use Lead27 for prospecting. Much useful knowledge about lead generation comes from practice: which search approaches find the right businesses, how teams decide which scored leads to contact first, and how to keep exported lists tidy. The community is designed to let users share that experience.",
      ],
    },
    {
      heading: "Topics The Community Is Intended To Cover",
      body: [],
      bullets: [
        "Search strategies for local businesses on Google Maps",
        "Using LinkedIn and IndiaMART sources together",
        "Interpreting AI lead scores within your own sales process",
        "Using SEO reports as a conversation starter with prospects",
        "Workflows for moving organised leads into outreach",
        "Ideas and requests for future features",
      ],
    },
    {
      heading: "Participation Guidelines",
      body: [
        "A useful community depends on clear expectations. Lead27 intends to publish guidelines before the space opens.",
      ],
      bullets: [
        "Never post personal contact details from your lead lists",
        "Keep discussions respectful and on topic",
        "Disclose any commercial interest when recommending a service",
        "Use support, not the community, for account-specific problems",
      ],
    },
    {
      heading: "How Community Input Reaches The Product Team",
      body: [
        "Discussions are intended to be read by the people who build Lead27. Recurring questions may lead to new academy material, and well-supported ideas are expected to be considered alongside requests submitted through the feedback service. Community answers are not official guidance, so the docs remain the reference for how features work.",
      ],
    },
  ],

  "/platform-ecosystem/academy": [
    {
      heading: "Structured Learning For Lead27 Users",
      body: [
        "The academy is planned as a set of guided lessons that teach both how to use Lead27 and how to prospect well. Product knowledge alone does not produce good pipelines, so the academy is designed to pair feature walkthroughs with practical prospecting method.",
      ],
    },
    {
      heading: "Planned Learning Paths",
      body: [],
      bullets: [
        "Getting started: setting up a workspace and running a first search",
        "Defining your ideal customer before you search",
        "Reading and acting on AI lead scores",
        "Using SEO reports to prepare relevant outreach",
        "Keeping lead lists clean, deduplicated and export-ready",
        "Managing a prospecting team inside one workspace",
      ],
    },
    {
      heading: "Learning By Doing",
      body: [
        "Lessons are intended to end with a short task carried out in your own workspace, such as building a list for a single city and sector or reviewing the top twenty scored leads and noting why each ranks where it does. Practice in real context tends to stick better than reading alone.",
      ],
    },
    {
      heading: "Getting The Most From The Academy",
      body: [
        "The academy is designed to be used in short sessions rather than as a single long course.",
      ],
      bullets: [
        "Complete the getting started path before inviting your team",
        "Revisit lessons when your target market changes",
        "Share relevant lessons with new team members during onboarding",
        "Suggest missing topics through the feedback service",
      ],
    },
  ],

  "/platform-ecosystem/billing": [
    {
      heading: "What The Billing Area Is Designed To Cover",
      body: [
        "The billing service is planned as the place where workspace owners and finance contacts manage the commercial side of a Lead27 subscription. It is intended to be separate from the prospecting workspace so that finance staff can do their work without needing access to lead data.",
      ],
      bullets: [
        "Viewing your current plan: Free, Growth or Scale",
        "Changing plans as your team's needs change",
        "Downloading invoices and receipts",
        "Updating billing contact and company details",
        "Reviewing plan usage against included limits",
      ],
    },
    {
      heading: "What To Check On Every Invoice",
      body: [
        "A short review each billing period helps catch errors early and keeps records accurate for your accounts team.",
      ],
      bullets: [
        "Your legal company name and billing address are correct",
        "The plan shown matches the plan you expect to be on",
        "The billing period dates are as expected",
        "Any tax details your organisation requires are present",
        "Any plan change during the period is reflected clearly",
      ],
    },
    {
      heading: "Choosing Between Plans",
      body: [
        "The right plan depends on how many people prospect, how many leads you work through and which features you rely on. Teams often start on Free to validate fit and move to Growth or Scale once Lead27 is part of their regular process. Current plan details are published on the pricing page, which remains the authoritative source.",
      ],
    },
    {
      heading: "Giving Finance Colleagues The Right Access",
      body: [
        "Billing access is intended to be grantable without granting access to prospect data. This allows a finance team member to download invoices and update billing details while sales staff continue to own the workspace. Review billing access whenever finance responsibilities change.",
      ],
    },
  ],

  "/platform-ecosystem/onboarding": [
    {
      heading: "From Sign-Up To A First Useful Lead List",
      body: [
        "The onboarding service is planned to guide new customers from creating a workspace to producing a lead list they can actually use. The aim is a practical first result, not a tour of every feature.",
      ],
    },
    {
      heading: "What To Prepare Before You Begin",
      body: [
        "Onboarding goes faster when a few decisions are made in advance.",
      ],
      bullets: [
        "A short description of your ideal customer",
        "The sectors and locations you want to target",
        "Which sources matter most: Google Maps, LinkedIn or IndiaMART",
        "Who on your team will use Lead27 and in what role",
        "Where exported leads will go next in your process",
      ],
    },
    {
      heading: "A Typical Onboarding Sequence",
      body: [],
      bullets: [
        "Set up the workspace and invite the first colleagues",
        "Run a narrow search for one sector in one location",
        "Review AI lead scores and remove clear mismatches",
        "Generate an SEO report for a promising prospect",
        "Export a small, organised list and test it in your outreach",
      ],
    },
    {
      heading: "Avoiding Common Early Mistakes",
      body: [
        "New users often search too broadly, which produces long lists that are hard to act on. Starting narrow, learning how scoring responds to your criteria and then widening the search usually produces better results. Onboarding is also intended to point to the academy for deeper learning once the basics are in place.",
      ],
    },
  ],

  "/platform-ecosystem/feedback-hub": [
    {
      heading: "Purpose Of The Feedback Service",
      body: [
        "The feedback service is planned as a structured way for customers to suggest improvements to Lead27. It is designed to capture ideas in a form the product team can compare, prioritise and respond to, rather than leaving them scattered across emails and calls.",
      ],
    },
    {
      heading: "What Makes Feedback Useful",
      body: [
        "The most actionable feedback explains the problem rather than prescribing a solution.",
      ],
      bullets: [
        "Describe the task you were trying to complete",
        "Explain what made it slow, confusing or impossible",
        "Say how often you encounter the issue",
        "Note how many people on your team are affected",
        "Suggest a solution only after the problem is clear",
      ],
    },
    {
      heading: "How Suggestions Are Expected To Be Handled",
      body: [
        "Submitted ideas are intended to be grouped with similar requests so that patterns become visible. Each idea may be marked as under review, planned, not planned or released. Not every suggestion will be built, and Lead27 aims to explain decisions where it reasonably can.",
      ],
      bullets: [
        "Duplicates are merged so support for an idea is counted together",
        "Status changes are intended to be visible to the submitter",
        "Released improvements are expected to appear in the changelog",
        "Bugs are redirected to support rather than handled as ideas",
      ],
    },
    {
      heading: "Feedback And Privacy",
      body: [
        "Feedback may be visible to other customers if the service includes public voting. Do not include prospect names, contact details or confidential business information in a suggestion. Describe the situation in general terms instead.",
      ],
    },
  ],

  "/platform-ecosystem/partner-portal": [
    {
      heading: "The Partner Programme As An Umbrella",
      body: [
        "The partners service is planned as the entry point for organisations that want a commercial or technical relationship with Lead27. It is intended to explain the different relationship types and direct each organisation to the programme that fits, whether that is referral, resale, integration or supply.",
      ],
    },
    {
      heading: "Relationship Types Under Consideration",
      body: [],
      bullets: [
        "Affiliates who refer new customers through content or recommendations",
        "Resellers who include Lead27 in their own client offering",
        "Technical partners who build connections to Lead27",
        "Marketplace contributors who publish add-ons or templates",
        "Vendors who supply services to Lead27 itself",
      ],
    },
    {
      heading: "What Lead27 Looks For In A Partner",
      body: [
        "Partnerships work best when both sides serve the same customers well. Lead27 is expected to favour partners who understand prospecting and who share its approach to responsible data use.",
      ],
      bullets: [
        "A clear audience of sales, marketing or growth teams",
        "Honest representation of what Lead27 does and does not do",
        "Respect for privacy and data protection obligations",
        "Willingness to share customer feedback constructively",
      ],
    },
    {
      heading: "Preparing An Enquiry",
      body: [
        "When the programme opens, an enquiry will be easier to assess if it explains who your customers are, how Lead27 would help them and which relationship type you are considering. Programme terms will be published before any agreement is offered.",
      ],
    },
  ],

  "/platform-ecosystem/vendor-portal": [
    {
      heading: "Information For Organisations That Supply Lead27",
      body: [
        "The vendors service is planned for suppliers who provide goods or services to Lead27 as a company. It is distinct from the partner programmes, which concern organisations that serve Lead27 customers. The aim is to give suppliers a clear, consistent route for registration, documentation and communication.",
      ],
    },
    {
      heading: "What Vendors Are Expected To Provide",
      body: [
        "Lead27 handles business and contact data, so suppliers with access to systems or information are expected to meet appropriate standards.",
      ],
      bullets: [
        "Accurate company registration and tax details",
        "A named contact for commercial and security matters",
        "A description of any data the vendor would access or process",
        "Information about security and privacy practices",
        "Agreement to Lead27 supplier terms once published",
      ],
    },
    {
      heading: "A Typical Vendor Journey",
      body: [],
      bullets: [
        "Initial enquiry and description of the proposed service",
        "Review of fit, cost and any data protection implications",
        "Registration and agreement on terms",
        "Ongoing delivery with periodic review",
        "Orderly offboarding when the relationship ends",
      ],
    },
    {
      heading: "Relationship With Procurement",
      body: [
        "The vendors area covers how suppliers work with Lead27. The procurement service covers the reverse: how customers buy Lead27 through their own purchasing processes. Keeping the two separate avoids confusion over which forms and contacts apply.",
      ],
    },
  ],

  "/platform-ecosystem/affiliate-portal": [
    {
      heading: "Recommending Lead27 To Your Audience",
      body: [
        "The affiliates service is planned for writers, educators, consultants and communities who want to recommend Lead27 to their audiences. It is designed to give affiliates the materials and tracking they need while keeping recommendations accurate.",
      ],
    },
    {
      heading: "Who The Affiliate Programme Is Likely To Suit",
      body: [],
      bullets: [
        "Authors of content about sales, prospecting or lead generation",
        "Trainers who teach B2B outreach or local business marketing",
        "Consultants who advise small sales teams on tooling",
        "Communities of founders, freelancers or agency owners",
      ],
    },
    {
      heading: "Standards For Honest Recommendations",
      body: [
        "Affiliate content reflects on Lead27 as well as the affiliate. The programme is expected to set clear standards.",
      ],
      bullets: [
        "Disclose the affiliate relationship clearly to your audience",
        "Describe features accurately and avoid exaggerated outcomes",
        "Do not imply Lead27 endorses you beyond the affiliate relationship",
        "Do not bid on Lead27 brand terms in paid search without permission",
        "Do not send unsolicited messages to promote Lead27",
      ],
    },
    {
      heading: "What Affiliates Can Expect From Lead27",
      body: [
        "Affiliates are intended to receive approved product descriptions, current plan information for Free, Growth and Scale, and a way to see referrals they have generated. Commission terms will be published with the programme and are not described here.",
      ],
    },
  ],

  "/platform-ecosystem/reseller-portal": [
    {
      heading: "Including Lead27 In A Client Offering",
      body: [
        "The resellers service is planned for agencies, consultancies and service providers who want to offer Lead27 to their own clients as part of a wider package. Many agencies already run prospecting on behalf of clients, and the reseller model is designed to make that arrangement clear and manageable.",
      ],
    },
    {
      heading: "Responsibilities A Reseller Would Take On",
      body: [],
      bullets: [
        "Explaining Lead27 accurately to each client",
        "Providing first-line help with everyday questions",
        "Managing client workspaces and user access",
        "Ensuring clients understand their data responsibilities",
        "Passing product feedback from clients to Lead27",
      ],
    },
    {
      heading: "Operational Questions To Settle Early",
      body: [
        "A reseller arrangement works best when ownership questions are answered at the start, before any client data is collected.",
      ],
      bullets: [
        "Who owns each workspace and the leads within it",
        "What happens to client data if a client moves to another agency",
        "Who the client contacts for billing questions",
        "How escalations reach Lead27 support",
      ],
    },
    {
      heading: "How Resellers Differ From Affiliates",
      body: [
        "An affiliate points people to Lead27 and steps back. A reseller remains part of the client relationship on an ongoing basis. Because that involvement is deeper, reseller terms are expected to be more detailed and will be published with the programme.",
      ],
    },
  ],

  "/platform-ecosystem/marketplace": [
    {
      heading: "Extending Lead27 With Add-Ons And Templates",
      body: [
        "The marketplace is planned as a catalogue of extensions that help customers get more from their Lead27 workspace. It is intended to host ready-made assets and connections so that teams do not have to build common workflows from scratch.",
      ],
    },
    {
      heading: "Kinds Of Listings Under Consideration",
      body: [],
      bullets: [
        "Search templates for common sectors and locations",
        "Lead scoring presets for particular sales models",
        "Export layouts that match common outreach formats",
        "Connections built by technical partners",
        "Guides and playbooks from experienced practitioners",
      ],
    },
    {
      heading: "Evaluating A Listing Before You Use It",
      body: [
        "Any extension that touches lead data deserves a careful look before it is enabled for a whole team.",
      ],
      bullets: [
        "Check who published the listing and how to contact them",
        "Read what data the listing can access and why",
        "Try it on a small, non-critical lead list first",
        "Confirm how to remove it and what happens to its data",
      ],
    },
    {
      heading: "Standards For Publishers",
      body: [
        "Listings are expected to go through a review before appearing in the marketplace. Publishers will be asked to describe their listing accurately, state its data access plainly and keep it maintained. Listings that fall out of date or break published guidelines may be withdrawn.",
      ],
    },
  ],

  "/platform-ecosystem/procurement": [
    {
      heading: "Helping Organisations Buy Lead27 Through Formal Processes",
      body: [
        "Larger organisations often cannot simply sign up with a card. The procurement service is planned to support buyers who need documentation, review and approval before a subscription can begin. It is designed to collect the material a purchasing or legal team typically asks for in one place.",
      ],
    },
    {
      heading: "Documents Buyers Commonly Request",
      body: [],
      bullets: [
        "A clear description of the service and plans offered",
        "Terms of service and privacy policy",
        "A summary of security and data handling practices",
        "Company and tax information for supplier registration",
        "Contact details for commercial and security questions",
      ],
    },
    {
      heading: "Preparing Your Internal Review",
      body: [
        "Procurement moves faster when the requesting team has answered the obvious questions before review begins.",
      ],
      bullets: [
        "Which team will use Lead27 and for what purpose",
        "Which data sources will be used: Google Maps, LinkedIn or IndiaMART",
        "Which plan is being considered and why",
        "Where exported leads will be stored afterwards",
        "Who will own the workspace and administer access",
      ],
    },
    {
      heading: "Working With Security Questionnaires",
      body: [
        "Many organisations send a standard security questionnaire. Lead27 intends to answer such questionnaires accurately and to say plainly when a control is not in place rather than overstating its position. The trust service is expected to hold reference material that shortens this process.",
      ],
    },
  ],

  "/platform-ecosystem/developers": [
    {
      heading: "A Starting Point For Technical Teams",
      body: [
        "The developers service is planned as the landing area for engineers who want to connect Lead27 to other systems. It is intended to orient developers and route them to the right technical resource rather than to hold detailed reference material itself.",
      ],
    },
    {
      heading: "Problems Developers Are Likely To Solve",
      body: [],
      bullets: [
        "Moving organised leads into a CRM or internal database",
        "Triggering prospect searches from internal tools",
        "Reading AI lead scores into existing reporting",
        "Automating routine exports on a schedule",
        "Building marketplace listings or partner connections",
      ],
    },
    {
      heading: "How The Technical Services Relate",
      body: [
        "Several planned subdomains serve technical users, and each has a distinct role.",
      ],
      bullets: [
        "Docs explains concepts and provides reference material",
        "API is the programmatic interface itself",
        "Sandbox is a safe environment for testing",
        "Integrations covers ready-made connections",
        "Status and changelog report health and changes",
      ],
    },
    {
      heading: "Before You Build",
      body: [
        "Check whether an existing integration or export already meets the need before writing custom code. Where custom work is justified, agree internally on who owns the connection, where credentials will be stored and how failures will be noticed. These decisions are harder to make after something is already running.",
      ],
    },
  ],

  "/platform-ecosystem/documentation": [
    {
      heading: "The Reference Library For Lead27",
      body: [
        "The docs service is planned as the authoritative written reference for how Lead27 works. Where the academy teaches and the community discusses, the docs state precisely what each feature does. It is intended to serve both everyday users and technical teams.",
      ],
    },
    {
      heading: "Planned Documentation Areas",
      body: [],
      bullets: [
        "Workspace concepts: searches, lead lists and organisation",
        "Data sources and what each one contributes",
        "How AI lead scoring is presented and how to interpret it",
        "SEO reports and enrichment outputs",
        "Export formats and field descriptions",
        "Technical reference for programmatic access",
      ],
    },
    {
      heading: "How The Docs Are Intended To Be Written",
      body: [
        "Documentation is only useful if it can be trusted, so Lead27 plans to follow a few rules.",
      ],
      bullets: [
        "Describe current behaviour, not planned behaviour",
        "Mark clearly anything that is in preview",
        "Date significant revisions and link them to the changelog",
        "Use plain language and define terms on first use",
      ],
    },
    {
      heading: "Reporting A Documentation Problem",
      body: [
        "If a page is wrong, unclear or missing, report it. A short note saying which page, what it says and what you observed instead is usually enough. Corrections to documentation are treated as product fixes, because inaccurate docs cause the same harm as a defect.",
      ],
    },
  ],

  "/platform-ecosystem/api": [
    {
      heading: "What The API Is Designed To Enable",
      body: [
        "The API is planned as the programmatic interface to Lead27, intended to let approved applications work with the same prospect data that users see in the workspace. Its purpose is to remove manual copying between Lead27 and the other systems a team relies on. No technical specification is published yet, and nothing on this page should be read as a commitment to particular operations or limits.",
      ],
    },
    {
      heading: "Typical Uses Under Consideration",
      body: [],
      bullets: [
        "Retrieving organised lead lists for use in another system",
        "Reading AI lead scores alongside lead records",
        "Starting searches from internal tooling",
        "Retrieving SEO report and enrichment outputs",
        "Keeping an external record in step with workspace changes",
      ],
    },
    {
      heading: "Good Practice For API Consumers",
      body: [
        "Programmatic access magnifies both good and bad habits. These principles apply whatever the final design.",
      ],
      bullets: [
        "Store credentials in a secrets manager, never in source code",
        "Give each integration its own credential so it can be revoked alone",
        "Request only the data the integration actually needs",
        "Handle errors and retries gracefully rather than looping",
        "Log enough to diagnose problems without logging personal data",
      ],
    },
    {
      heading: "Planning For Change",
      body: [
        "Interfaces evolve. Lead27 intends to announce changes that affect API consumers through the changelog and to give notice before removing behaviour. Building integrations that tolerate additional fields and check the changelog regularly will reduce disruption.",
      ],
    },
  ],

  "/platform-ecosystem/system-status": [
    {
      heading: "Purpose Of The Status Page",
      body: [
        "The status service is planned as the public record of Lead27 service health. When something is not working, customers should be able to confirm quickly whether the problem is known and being addressed, without opening a support request.",
      ],
    },
    {
      heading: "Components The Status Page May Report On",
      body: [],
      bullets: [
        "The core prospecting workspace",
        "Searches against each data source",
        "AI lead scoring and enrichment processing",
        "SEO report generation",
        "Exports and programmatic access",
      ],
    },
    {
      heading: "How To Read An Incident Update",
      body: [
        "Incident updates typically move through stages. Understanding them helps you decide what to do while an issue is open.",
      ],
      bullets: [
        "Investigating: a problem has been reported and is being examined",
        "Identified: the cause is understood and a fix is being prepared",
        "Monitoring: a fix is in place and is being watched",
        "Resolved: normal service has returned",
        "Check the affected component list to see whether your work is touched",
      ],
    },
    {
      heading: "After An Incident",
      body: [
        "For significant incidents, Lead27 intends to publish a short summary of what happened, its effect on customers and what will change to prevent a repeat. If you still see problems after an incident is marked resolved, contact support and mention the incident so it can be linked.",
      ],
    },
  ],

  "/platform-ecosystem/integrations": [
    {
      heading: "Connecting Lead27 To The Rest Of Your Stack",
      body: [
        "The integrations service is planned as a directory of ready-made connections between Lead27 and other tools. Prospecting is only the first step of a sales process, and leads are most valuable when they flow cleanly into the systems where outreach and follow-up happen. No third-party integrations are confirmed at this stage.",
      ],
    },
    {
      heading: "Data Sources Versus Destinations",
      body: [
        "It helps to distinguish where data comes from and where it goes. Google Maps, LinkedIn and IndiaMART are the confirmed sources of business and contact information in Lead27. Integrations are mainly concerned with destinations: the places organised, scored leads are sent afterwards.",
      ],
    },
    {
      heading: "Categories Of Integration Under Consideration",
      body: [],
      bullets: [
        "Customer relationship management systems",
        "Email outreach and sequencing tools",
        "Spreadsheets and shared data stores",
        "Team messaging for lead alerts",
        "Reporting and analytics tools",
      ],
    },
    {
      heading: "Checklist Before Switching On An Integration",
      body: [],
      bullets: [
        "Map Lead27 fields to fields in the destination system",
        "Decide how duplicates should be detected and handled",
        "Confirm who owns the integration and receives error alerts",
        "Test with a small list before enabling for the whole team",
        "Document the setup so a colleague can maintain it",
      ],
    },
  ],

  "/platform-ecosystem/sandbox": [
    {
      heading: "A Safe Place To Test",
      body: [
        "The sandbox is planned as an isolated environment where developers and partners can test connections to Lead27 without affecting live workspaces or real lead lists. It is intended to behave like the production service closely enough to be useful while keeping test activity separate.",
      ],
    },
    {
      heading: "What The Sandbox Is Suited To",
      body: [],
      bullets: [
        "Building and debugging a new integration",
        "Testing field mappings before connecting a CRM",
        "Rehearsing changes announced in the changelog",
        "Training staff on programmatic workflows",
        "Demonstrating a marketplace listing during review",
      ],
    },
    {
      heading: "Test Data Hygiene",
      body: [
        "Sandboxes become unreliable and risky when they fill with real or messy data. A few habits keep them useful.",
      ],
      bullets: [
        "Use clearly fictional businesses and contacts in tests",
        "Never copy real prospect data into the sandbox",
        "Label test records so they cannot be mistaken for real ones",
        "Use separate credentials from your production integration",
        "Clean up test data when a piece of work is finished",
      ],
    },
    {
      heading: "Moving From Sandbox To Production",
      body: [
        "Passing tests in the sandbox is a good sign, not a guarantee. Before going live, run the integration against a small production list, watch the results closely and confirm that error handling behaves as expected. Keep the sandbox setup available so that future changes can be tested the same way.",
      ],
    },
  ],

  "/platform-ecosystem/labs": [
    {
      heading: "Where Early Ideas Are Tried In The Open",
      body: [
        "Labs is planned as the home for experimental Lead27 features that are not ready to become part of the core product. It is intended to let interested customers try ideas early and influence how they develop, while making clear that labs features may change or disappear.",
      ],
    },
    {
      heading: "What To Expect From A Labs Feature",
      body: [],
      bullets: [
        "It may be incomplete or behave inconsistently",
        "It may change significantly between versions",
        "It may be withdrawn if it does not prove useful",
        "It is not covered by the same support expectations as core features",
        "It will be clearly labelled as experimental",
      ],
    },
    {
      heading: "Using Experiments Responsibly",
      body: [
        "Experiments are best used alongside, not instead of, your established workflow.",
      ],
      bullets: [
        "Avoid building critical processes on labs features",
        "Compare experimental outputs against your usual results",
        "Share observations so the experiment can improve",
        "Keep copies of anything you would not want to lose",
      ],
    },
    {
      heading: "From Labs To The Core Product",
      body: [
        "Some experiments will graduate. When that happens, the feature is expected to be documented in the docs, announced in the changelog and covered by normal support. Experiments that are retired will also be noted, so that users who relied on them are not surprised.",
      ],
    },
  ],

  "/platform-ecosystem/changelog": [
    {
      heading: "A Running Record Of What Changed",
      body: [
        "The changelog is planned as the dated record of changes to Lead27. It is intended to answer a simple question for any customer: what is different since I last looked? Entries are expected to be short, factual and linked to fuller documentation where needed.",
      ],
    },
    {
      heading: "Types Of Entry",
      body: [],
      bullets: [
        "New features added to the workspace",
        "Improvements to searches, scoring, enrichment or SEO reports",
        "Fixes for problems customers may have noticed",
        "Changes to export formats or programmatic access",
        "Deprecations and removals, with notice",
        "Labs experiments that graduate or are retired",
      ],
    },
    {
      heading: "Reading The Changelog Effectively",
      body: [
        "Not every change matters to every team. A quick scan focused on the areas you rely on is usually enough.",
      ],
      bullets: [
        "Check entries affecting exports if you feed leads into other tools",
        "Check programmatic changes if you maintain an integration",
        "Watch for deprecation notices and note their deadlines",
        "Share relevant entries with your team",
      ],
    },
    {
      heading: "What The Changelog Will Not Include",
      body: [
        "The changelog records changes that have happened, not plans. Future intentions belong in roadmap discussions and feedback status updates. Keeping the changelog strictly factual makes it a dependable reference.",
      ],
    },
  ],

  "/platform-ecosystem/careers-portal": [
    {
      heading: "Working On Lead27",
      body: [
        "The careers service is planned as the place where Lead27 publishes open roles and explains how it hires. Building a prospect intelligence platform draws on several disciplines, from data engineering to customer education, and the careers area is intended to describe that work honestly.",
      ],
    },
    {
      heading: "Areas Of Work At A Prospecting Platform",
      body: [],
      bullets: [
        "Engineering for search, data processing and the workspace",
        "Applied machine learning for lead scoring",
        "Product design for clear, efficient workflows",
        "Customer support and education",
        "Sales, partnerships and operations",
      ],
    },
    {
      heading: "What Applicants Can Expect",
      body: [
        "Lead27 intends to keep its hiring process clear and respectful of candidates' time.",
      ],
      bullets: [
        "Role descriptions that state real responsibilities",
        "An outline of interview stages before they begin",
        "Tasks proportionate to the role, if any are set",
        "A response to every application that reaches interview",
      ],
    },
    {
      heading: "Applying When No Role Fits",
      body: [
        "Open roles will be listed only when they genuinely exist. If none matches your experience, check back later rather than sending repeated speculative applications. Never pay any fee to apply; any request for payment is not from Lead27.",
      ],
    },
  ],

  "/platform-ecosystem/trust-portal": [
    {
      heading: "Why Trust Matters For A Lead Data Platform",
      body: [
        "Lead27 works with business and contact information, so customers need confidence in how that information is handled. The trust service is planned as a central reference for security, privacy and responsible data practice. It is intended to state facts plainly and to avoid claims that cannot be supported.",
      ],
    },
    {
      heading: "Topics The Trust Centre Is Expected To Cover",
      body: [],
      bullets: [
        "How data is gathered from Google Maps, LinkedIn and IndiaMART",
        "How customer workspace data is stored and protected",
        "Who can access customer data and under what conditions",
        "How data deletion and account closure are handled",
        "How to report a security concern",
      ],
    },
    {
      heading: "Your Responsibilities As A Customer",
      body: [
        "Trust is shared. Lead27 can protect the platform, but customers decide how they use the leads they find.",
      ],
      bullets: [
        "Follow the data protection laws that apply to your outreach",
        "Respect requests from contacts who ask not to be contacted",
        "Store exported leads securely in your own systems",
        "Limit workspace access to people who need it",
      ],
    },
    {
      heading: "Reporting A Concern",
      body: [
        "If you believe you have found a security weakness or a misuse of data, report it through the channel listed on the trust page. Include enough detail to reproduce the issue and avoid accessing data that is not yours while investigating.",
      ],
    },
  ],

  "/platform-ecosystem/media-portal": [
    {
      heading: "Resources For Journalists And Writers",
      body: [
        "The media service is planned as the place where journalists, analysts and writers can find accurate information about Lead27. It is intended to reduce the chance of errors by providing approved descriptions and a clear route for enquiries.",
      ],
    },
    {
      heading: "What The Media Area Is Designed To Offer",
      body: [],
      bullets: [
        "A short, approved description of Lead27",
        "Logo files and guidance on their correct use",
        "Product screenshots cleared for publication",
        "Published announcements in date order",
        "A contact route for press enquiries",
      ],
    },
    {
      heading: "Describing Lead27 Accurately",
      body: [
        "Lead27 is a prospect intelligence and lead generation platform. It brings businesses and contacts from Google Maps, LinkedIn and IndiaMART into one workspace, adds AI lead scoring, SEO reports and enrichment, and produces organised, export-ready leads. It is offered on Free, Growth and Scale plans.",
      ],
      bullets: [
        "Please do not describe planned services as available",
        "Please check figures with Lead27 before publishing them",
        "Please use the logo only as provided, without alteration",
      ],
    },
    {
      heading: "Making An Enquiry",
      body: [
        "Enquiries are handled more quickly when they state the publication, the deadline and the specific questions. Lead27 aims to answer factual questions accurately and will say when it cannot comment.",
      ],
    },
  ],

  "/platform-ecosystem/investor-portal": [
    {
      heading: "Purpose Of The Investor Area",
      body: [
        "The investors service is planned as a place for information relevant to current and prospective investors in Lead27. Its intent is to communicate the company's direction responsibly, without making forward-looking claims that cannot be supported. No financial figures are published on this page.",
      ],
    },
    {
      heading: "How Lead27 Describes Its Business",
      body: [
        "Lead27 addresses a common problem for sales and growth teams: finding the right prospects and understanding them well enough to make contact worthwhile. It combines data from Google Maps, LinkedIn and IndiaMART with AI lead scoring, SEO reports and enrichment in one workspace, sold on Free, Growth and Scale plans.",
      ],
      bullets: [
        "A free plan lowers the barrier to evaluating the product",
        "Paid plans grow with team size and usage",
        "Supporting services aim to reduce friction across the customer lifecycle",
        "Partner programmes are intended to extend reach",
      ],
    },
    {
      heading: "Information The Area May Hold",
      body: [],
      bullets: [
        "Company overview and mission",
        "Published announcements relevant to investors",
        "Governance and policy information",
        "A contact route for investor enquiries",
      ],
    },
    {
      heading: "A Note On Forward-Looking Statements",
      body: [
        "Descriptions of planned services across this site express intent, not guarantees. Plans can change as Lead27 learns from customers and the market. Readers should not rely on descriptions of planned services when making financial decisions.",
      ],
    },
  ],

  "/platform-ecosystem/sustainability-portal": [
    {
      heading: "Sustainability For A Software Company",
      body: [
        "Software has a less visible footprint than manufacturing, but it is not zero. Computing, data storage and AI processing all use energy. The sustainability service is planned to describe how Lead27 thinks about these effects and what it intends to do about them, without claiming results it has not measured.",
      ],
    },
    {
      heading: "Where A Prospecting Platform's Footprint Comes From",
      body: [],
      bullets: [
        "Processing searches across multiple data sources",
        "Running AI lead scoring and enrichment",
        "Generating SEO reports",
        "Storing workspaces and exported lists",
        "Staff equipment and travel",
      ],
    },
    {
      heading: "Practical Principles Lead27 Intends To Follow",
      body: [
        "The most effective improvements for a software business usually come from doing less unnecessary work.",
      ],
      bullets: [
        "Avoid repeating processing that has already been done",
        "Retain data only as long as it serves a clear purpose",
        "Prefer efficient designs when choosing between approaches",
        "Measure before making public claims",
      ],
    },
    {
      heading: "How Customers Can Help",
      body: [
        "Focused prospecting is both more effective and more efficient. Narrow searches, prompt removal of irrelevant leads and deleting old exports you no longer need all reduce wasted processing and storage while improving the quality of your pipeline.",
      ],
    },
  ],
};
