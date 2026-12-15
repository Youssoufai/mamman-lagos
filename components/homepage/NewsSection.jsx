import Link from 'next/link'
import SectionHeading from '../shared/SectionHeading'
import ArrowLink from '../shared/ArrowLink'
import ArticleCard from '../content/ArticleCard'
import FormattedDate from '../shared/FormattedDate'

export default function NewsSection({ articles, speeches }) {
  const [lead, ...rest] = articles
  return (
    <section aria-labelledby="news-title" className="border-t border-stone-300 bg-paper-50 py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading number="05" eyebrow="News & media" id="news-title" title="Announcements, press and speeches" />
          <ArrowLink href="/news" className="shrink-0">
            Newsroom
          </ArrowLink>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            {lead ? (
              <div className="grid gap-10 md:grid-cols-2">
                <div className="md:col-span-2">
                  <ArticleCard article={lead} />
                </div>
                <div className="md:col-span-2">
                  {rest.slice(0, 3).map((a) => (
                    <ArticleCard key={a._id} article={a} layout="row" />
                  ))}
                </div>
              </div>
            ) : (
              <div className="border-y border-stone-300 py-10">
                <p className="font-serif text-2xl text-ink">No articles have been published yet.</p>
                <p className="mt-3 max-w-lg text-muted">Official news, announcements and press releases from the media office will appear here.</p>
              </div>
            )}
          </div>

          <aside aria-labelledby="speeches-aside" className="lg:col-span-4 lg:border-l lg:border-stone-300 lg:pl-10">
            <h3 id="speeches-aside" className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
              Speeches &amp; statements
            </h3>
            {speeches.length ? (
              <ul className="mt-6 divide-y divide-stone-300 border-y border-stone-300">
                {speeches.slice(0, 4).map((s) => (
                  <li key={s._id} className="group relative py-5">
                    <FormattedDate value={s.date} short className="text-sm text-muted" />
                    <p className="mt-1 font-serif text-xl leading-snug text-ink">
                      <Link href={`/speeches/${s.slug}`} className="after:absolute after:inset-0 group-hover:text-ink-700">
                        {s.title}
                      </Link>
                    </p>
                    {s.event ? <p className="mt-1 text-sm text-muted">{s.event}</p> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-muted">Official transcripts of speeches and statements will be published here.</p>
            )}
            <div className="mt-6">
              <ArrowLink href="/speeches">All speeches</ArrowLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
