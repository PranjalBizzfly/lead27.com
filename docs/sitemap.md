# Sitemap (300 routes)

| Section | Hub | Routes | Status mix |
|---|---|---|---|
| Main website & conference | `/` | 15 | official, with 2 editorial (`/zurich`, `/who-should-attend`) |
| Conference themes & leadership topics | `/themes` | 30 | editorial |
| Performance vs. Possibility | `/performance-vs-possibility` | 30 | hub official, 29 editorial |
| Transformation vs. Capacity | `/transformation-vs-capacity` | 30 | hub official, 29 editorial |
| Human vs. Machine | `/human-vs-machine` | 30 | hub official, 29 editorial |
| Speakers & profiles | `/speakers` | 30 | hub, plus 29 role-perspective articles (no named people) |
| Sessions & presentations | `/sessions` | 25 | hub, plus 24 discussion guides |
| Workshops & program | `/workshops` | 20 | editorial |
| Networking & community | `/community` | 15 | editorial |
| Partners & sponsors | `/partners` | 15 | hub, `/partners/become-a-partner`, 13 industry-participation articles |
| Board & Hall of Fame | `/board`, `/hall-of-fame` | 10 | 2 hubs, plus 4 governance and 4 recognition articles |
| Gallery & archives | `/gallery` | 10 | hub, plus 9 archive and image-policy articles |
| Blog & leadership insights | `/insights` | 15 | editorial |
| Resources & guides | `/resources` | 10 | editorial |
| FAQ, contact & legal | `/faq` | 5 | `/faq`, `/contact`, `/imprint`, `/privacy`, `/terms` |
| Additional editorial | `/perspectives` | 10 | editorial |
| **Total** | | **300** | all 300 indexable |

The full route list is in [page-inventory.md](page-inventory.md). `sitemap.xml` lists all 300 pages. Verified speaker, session, partner, board and gallery records are added as new pages via `src/content/verified.ts` (the `slots()` helper in pages.ts reserves paths for them).
