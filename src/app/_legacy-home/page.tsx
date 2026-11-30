import Link from "next/link";
import { Container, CardGrid, ThemeCards, CTA, FaqList } from "@/components/ui";
import { NewsletterForm } from "@/components/Forms";
import { pageByPath, pagesInCategory } from "@/content/pages";
import { site, themes } from "@/content/site";
import { faqs } from "@/content/faq";

const ev = site.edition2026;

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "LEAD27 2026",
  description: "International leadership conference: Navigate Through Tensions.",
  startDate: ev.isoDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: ev.venue, address: { "@type": "PostalAddress", addressLocality: ev.city, addressCountry: "CH" } },
  organizer: { "@type": "Organization", name: "LEAD27", url: site.url },
};

function SectionHead({ eyebrow, title, href, link }: { eyebrow: string; title: string; href?: string; link?: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl text-balance">{title}</h2>
      </div>
      {href && <Link href={href} className="shrink-0 text-sm font-medium underline-offset-4 hover:underline">{link} →</Link>}
    </div>
  );
}

const pick = (paths: string[]) => paths.map((p) => pageByPath.get(p)!).filter(Boolean);

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="tension-orb left-[55%] top-[-10%] h-[34rem] w-[34rem]" />
          <div className="tension-orb rev left-[62%] top-[8%] h-[28rem] w-[28rem]" />
          <div className="absolute left-[58%] top-[30%] h-40 w-40 rounded-full bg-brass/20 blur-3xl" />
        </div>
        <Container className="relative py-24 sm:py-32 lg:py-40">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-light">International Leadership Conference</p>
          <h1 className="fade-up mt-6 font-display text-6xl leading-[0.95] sm:text-8xl lg:text-9xl">
            Navigate<br />Through<br /><em className="text-brass-light">Tensions.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-paper/75">
            LEAD27 brings leaders together to face the tensions that define their work, from performance and possibility to humans and machines.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/navigate-through-tensions" className="rounded-full bg-brass px-7 py-3 font-medium text-ink transition hover:bg-brass-light">Discover The Message</Link>
            <Link href="/registration" className="rounded-full border border-paper/30 px-7 py-3 font-medium transition hover:border-paper">Registration Status</Link>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-1 gap-6 border-t border-paper/15 pt-8 text-sm sm:grid-cols-3">
            <div><dt className="text-paper/50">Edition 2026</dt><dd className="mt-1 font-display text-xl">{ev.date}</dd></div>
            <div><dt className="text-paper/50">Venue</dt><dd className="mt-1 font-display text-xl">{ev.venue}</dd></div>
            <div><dt className="text-paper/50">City</dt><dd className="mt-1 font-display text-xl">{ev.city}, CH</dd></div>
          </dl>
        </Container>
      </section>

      {/* Status banner */}
      <div className="border-b border-line bg-paper-2">
        <Container className="flex flex-col gap-2 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>LEAD27 2026 took place on {ev.date}. Future editions will be announced through official channels.</p>
          <Link href="/stay-informed" className="font-medium underline underline-offset-4">Get Notified</Link>
        </Container>
      </div>

      {/* Narrative */}
      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">The Message</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-balance">Leadership Is Not Choosing Sides. It Is Holding The Tension.</h2>
          </div>
          <div className="prose-lead space-y-4 text-lg text-muted">
            <p>Problems can be solved. Tensions have to be navigated. Leaders today must deliver performance while creating possibility, transform while protecting capacity, and use intelligent machines while keeping people in charge.</p>
            <p>LEAD27 is built around these three tensions, and around the judgement it takes to move between them.</p>
            <Link href="/navigate-through-tensions" className="inline-block pt-2 font-medium text-ink underline underline-offset-4">Read About Navigate Through Tensions →</Link>
          </div>
        </Container>
      </section>

      {/* Themes */}
      <section className="pb-24">
        <Container>
          <SectionHead eyebrow="Three Central Themes" title="The Tensions At The Heart Of LEAD27" href="/conference-themes-and-leadership-topics" link="All leadership topics" />
          <ThemeCards />
        </Container>
      </section>

      {/* Tension deep dives */}
      <section className="bg-white py-24">
        <Container>
          <SectionHead eyebrow="Inside The Themes" title="Explore Each Tension In Depth" />
          <div className="grid gap-12 lg:grid-cols-3">
            {themes.map((t) => {
              const items = pagesInCategory(t.key).filter((p) => p.kind === "article").slice(0, 4);
              return (
                <div key={t.key}>
                  <h3 className="font-display text-2xl">{t.name}</h3>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {items.map((p) => (
                      <li key={p.path}><Link href={p.path} className="flex justify-between gap-4 py-3 text-sm hover:text-brass"><span>{p.title}</span><span aria-hidden>→</span></Link></li>
                    ))}
                  </ul>
                  <Link href={t.path} className="mt-4 inline-block text-sm font-medium underline underline-offset-4">All {t.name} articles</Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Conference intro + program */}
      <section className="py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">The Conference</p>
            <h2 className="mt-3 font-display text-4xl text-balance">Sessions, Workshops And Conversations In Zurich</h2>
            <p className="mt-5 text-muted">LEAD27 2026 brought leaders together at {ev.venue}, {ev.city}, for sessions, presentations, workshops and executive networking around the three central themes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/the-conference" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-brass">About The Conference</Link>
              <Link href="/venue" className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium hover:border-ink">The Venue</Link>
            </div>
          </div>
          <ol className="relative space-y-6 border-l border-line pl-8">
            {[
              ["Speakers", "Leaders and experts on the three tensions. Profiles are published once verified.", "/speakers"],
              ["Sessions & presentations", "Keynotes and talks on Performance, Transformation and Human vs. Machine.", "/sessions-and-presentations"],
              ["Workshops", "Practical formats that turn insight into leadership practice.", "/workshops-and-program"],
              ["Networking", "Executive conversations that continue beyond the day.", "/networking-and-community"],
            ].map(([t, d, h], i) => (
              <li key={h} className="relative">
                <span className="absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-brass bg-paper text-[10px] text-brass">{i + 1}</span>
                <Link href={h} className="group block">
                  <h3 className="font-display text-xl group-hover:text-brass">{t}</h3>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Community / partners / gallery */}
      <section className="bg-paper-2 py-24">
        <Container>
          <SectionHead eyebrow="Community" title="People, Partners And Moments" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Networking & Community", "Peer exchange and the LEAD27 community.", "/networking-and-community"],
              ["Partners & Sponsors", "Organisations supporting LEAD27. Listed once verified.", "/partners-and-sponsors"],
              ["Gallery & Archives", "Official conference photography and archives.", "/gallery-and-archives"],
              ["Board Members", "The people guiding LEAD27.", "/board-members"],
              ["Hall of Fame", "Recognising leadership contributions.", "/hall-of-fame"],
              ["Become a Partner", "Start a partnership conversation.", "/partners-and-sponsors/become-a-partner"],
            ].map(([t, d, h]) => (
              <Link key={h} href={h} className="card-lift rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-xl">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Insights */}
      <section className="py-24">
        <Container>
          <SectionHead eyebrow="Leadership Insights" title="Editorial Perspectives On Leading Through Tension" href="/blog-and-leadership-insights" link="All insights" />
          <CardGrid items={pick(["/blog-and-leadership-insights/why-tensions-not-problems", "/blog-and-leadership-insights/three-tensions-every-leader-recognises", "/blog-and-leadership-insights/capacity-is-the-new-strategy"])} />
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">FAQ</p>
            <h2 className="mt-3 font-display text-4xl">Questions, Answered</h2>
            <Link href="/frequently-asked-questions" className="mt-6 inline-block text-sm font-medium underline underline-offset-4">All Questions →</Link>
          </div>
          <FaqList items={faqs.slice(0, 5)} />
        </Container>
      </section>

      {/* Newsletter + CTA */}
      <section className="py-24">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-4xl">Be The First To Hear What Comes Next</h2>
          <p className="mt-4 text-muted">Official announcements only, including future edition dates once confirmed.</p>
          <div className="mx-auto mt-8 max-w-lg text-left"><NewsletterForm /></div>
        </Container>
      </section>
      <CTA title="Navigate Through Tensions." text="Explore the themes, the conference and the community behind LEAD27." href="/about" label="About LEAD27" />
    </>
  );
}
