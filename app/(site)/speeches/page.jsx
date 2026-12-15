import Link from 'next/link'
import { getSpeeches } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import FormattedDate from '@/components/shared/FormattedDate'
import SampleBadge from '@/components/shared/SampleBadge'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'Speeches & Statements',
  description: 'Full transcripts of speeches and official statements by Mahmood Mamman Lagos.',
  path: '/speeches',
})

export default async function SpeechesPage() {
  const speeches = await getSpeeches()
  const byYear = speeches.reduce((acc, s) => {
    const year = s.date?.slice(0, 4) || 'Undated'
    ;(acc[year] ||= []).push(s)
    return acc
  }, {})

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Speeches', path: '/speeches' }])} />
      <PageHeader eyebrow="Speeches & statements" title="On the record" intro="Full transcripts of speeches and official statements, published as delivered or as officially released." />
      <section aria-label="Speech archive" className="container-site py-16 sm:py-20">
        {speeches.length ? (
          <div className="space-y-16">
            {Object.entries(byYear).map(([year, items]) => (
              <section key={year} aria-labelledby={`y-${year}`} className="grid gap-6 lg:grid-cols-12">
                <h2 id={`y-${year}`} className="font-serif text-5xl italic text-gold-700 lg:col-span-2">
                  {year}
                </h2>
                <ol className="divide-y divide-stone-300 border-y border-stone-300 lg:col-span-10">
                  {items.map((s) => (
                    <li key={s._id} className="group relative grid gap-2 py-7 sm:grid-cols-[9rem_1fr_auto] sm:gap-8">
                      <div className="text-sm text-muted">
                        <FormattedDate value={s.date} short />
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">{s.kind || 'Speech'}</p>
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-ink-700">
                          <Link href={`/speeches/${s.slug}`} className="after:absolute after:inset-0">
                            {s.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-muted">{[s.event, s.location].filter(Boolean).join(' · ')}</p>
                        {s.summary ? <p className="mt-3 max-w-2xl text-muted">{s.summary}</p> : null}
                        <SampleBadge show={s.sample} />
                      </div>
                      <span aria-hidden="true" className="hidden self-center text-xl text-muted transition-transform group-hover:translate-x-1 sm:block">→</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState title="No speeches or statements have been published yet." href="/news" linkLabel="Visit the newsroom">
            Transcripts are published by the media office, exactly as delivered or officially released.
          </EmptyState>
        )}
      </section>
    </>
  )
}
