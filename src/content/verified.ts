/**
 * Verified records from official LEAD27 sources. Empty until the reference audit can be completed.
 * When a record is added with a slot path (e.g. "/speakers/profile-01"), that page renders the
 * verified content instead of the pending notice and becomes indexable.
 */
export interface VerifiedRecord {
  path: string;
  name: string;
  role?: string;
  organisation?: string;
  image?: string; // path under /public, official asset only
  summary: string;
  body: string[];
  source: string; // URL of the official source
}

export const verified: VerifiedRecord[] = [];
