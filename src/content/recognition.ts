// Awards & Recognition data for /recognition.
//
// Honesty rules: only entries in `verifiedAwards` may ever be presented as won. Never invent titles,
// years, ratings or rankings. `recognitionPlatforms` lists public review/directory platforms where
// Lead27 may be reviewed in future; they link to the platform's public homepage only.

export type RecognitionStatus = "verified" | "potential";

export type Recognition = {
  id: string;
  platform: "Clutch" | "G2" | "Capterra" | "GetApp" | "Software Advice" | "GoodFirms" | "DesignRush" | (string & {});
  /** Short monogram shown in the badge (text only, no trademarked logos). */
  mark: string;
  title: string;
  category: string;
  /** Only set for verified awards. */
  year?: number;
  description: string;
  status: RecognitionStatus;
  /** Public https URL: the award/badge page for verified items, the platform homepage for potential ones. */
  verifyUrl?: string;
  /** Optional local logo path, only if a licensed logo file exists in /public. */
  logo?: string;
};

/**
 * Verified awards. EMPTY until Lead27 receives a real, checkable award.
 * To add one, append an object with status: "verified", the exact award title and year as issued,
 * and verifyUrl pointing to the platform's public page that proves it, e.g.
 *   { id: "clutch-2027", platform: "Clutch", mark: "C", title: "<exact award name>", category: "<as issued>",
 *     year: 2027, description: "<one line>", status: "verified", verifyUrl: "https://clutch.co/..." }
 */
export const verifiedAwards: Recognition[] = [];

/** Public platforms where Lead27 may be reviewed. Not awards. Category names are general descriptions. */
export const recognitionPlatforms: Recognition[] = [
  { id: "g2", platform: "G2", mark: "G2", title: "Software Reviews", category: "Lead Generation And Sales Intelligence Software", description: "A peer review marketplace where verified users rate B2B software.", status: "potential", verifyUrl: "https://www.g2.com/" },
  { id: "capterra", platform: "Capterra", mark: "Ca", title: "Software Reviews", category: "Lead Generation Software", description: "A software directory with user reviews to help businesses compare tools.", status: "potential", verifyUrl: "https://www.capterra.com/" },
  { id: "getapp", platform: "GetApp", mark: "GA", title: "Software Reviews", category: "Lead Generation Software", description: "A business app discovery site with user reviews and comparisons.", status: "potential", verifyUrl: "https://www.getapp.com/" },
  { id: "software-advice", platform: "Software Advice", mark: "SA", title: "Software Reviews", category: "Lead Generation Software", description: "A software review and advisory platform for business buyers.", status: "potential", verifyUrl: "https://www.softwareadvice.com/" },
  { id: "clutch", platform: "Clutch", mark: "Cl", title: "B2B Service Reviews", category: "Lead Generation And B2B Services", description: "A B2B ratings and reviews platform based on verified client interviews.", status: "potential", verifyUrl: "https://clutch.co/" },
  { id: "goodfirms", platform: "GoodFirms", mark: "GF", title: "B2B Service Reviews", category: "Lead Generation And B2B Services", description: "A research and review platform for service providers and software.", status: "potential", verifyUrl: "https://www.goodfirms.co/" },
  { id: "designrush", platform: "DesignRush", mark: "DR", title: "Agency Directory", category: "Lead Generation Agencies", description: "A B2B marketplace that lists and ranks agencies by service.", status: "potential", verifyUrl: "https://www.designrush.com/" },
];

/** Recognition themes Lead27 is working towards. None are awarded. */
export const recognitionThemes: { title: string; description: string; platforms: string[] }[] = [
  { title: "Industry Awards", description: "Independent industry programmes that recognise sales and marketing technology.", platforms: ["G2", "Clutch"] },
  { title: "Best Service Provider", description: "Recognition earned through verified client feedback on delivery and support.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Best Lead Generation Company", description: "Category listings for lead generation tools and agencies.", platforms: ["DesignRush", "Clutch"] },
  { title: "B2B Service Excellence", description: "Signals of consistent quality for business customers.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Customer Choice Awards", description: "Recognition driven by what real users say in public reviews.", platforms: ["Capterra", "GetApp", "Software Advice"] },
  { title: "Industry Rankings", description: "Category rankings that compare tools on public review data.", platforms: ["G2", "DesignRush"] },
  { title: "Software & Platform Review Recognition", description: "Badges awarded by software review platforms to well reviewed products.", platforms: ["G2", "Capterra", "GetApp"] },
];
