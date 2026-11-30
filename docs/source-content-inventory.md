# Source Content Inventory

| Content | Source | Location in code | Status |
|---|---|---|---|
| Name, tagline, 2026 date and venue | Project brief | `src/content/site.ts` | Official |
| Three themes and their scopes | Project brief | `src/content/site.ts` (`themes`) | Official |
| Logo | Client screenshot | `src/components/Header.tsx` (`LogoMark`, `Logo`), `src/app/icon.svg` | Official (recreated in code; replace with the vector original when available) |
| FAQ answers | Derived from the brief facts only | `src/content/faq.ts` | Official |
| Leadership, theme, workshop, community, insight, resource and perspective articles | Original editorial writing on the established themes | `src/content/topics.ts`, `src/content/editorial.ts` | Editorial (labelled on every page) |
| Real speakers, sessions, partners, board members, honourees, gallery images | **Not available** | add to `src/content/verified.ts` when verified | Not published |
| Role perspectives, discussion guides, industry, governance, recognition and archive articles | Original editorial writing | `src/content/editorial-sections.ts` | Editorial |
| Imprint entity, privacy controller | **Not available** | `/imprint`, `/privacy` | Placeholder text that says it must be added |
| Images and photography | **Not available** | — | None used. No stock photos. |

Rule: nothing goes into `verified.ts` without a `source` URL from an official LEAD27 channel.
