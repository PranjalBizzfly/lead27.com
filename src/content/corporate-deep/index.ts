import type { Section } from "@/content/types";
import { companyDeep } from "./company";
import { solutionsDeep } from "./solutions";
import { businessSupportDeep } from "./business-support";
import { trustLegalDeep } from "./trust-legal";
import { platformDeep } from "./platform";
import { dealsDeep } from "./deals";

// Page-specific sections for the corporate pages, keyed by path.
export const corporateDeep: Record<string, Section[]> = { ...companyDeep, ...solutionsDeep, ...businessSupportDeep, ...trustLegalDeep, ...platformDeep, ...dealsDeep };
