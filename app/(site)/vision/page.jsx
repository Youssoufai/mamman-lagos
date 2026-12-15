import { getPriorities } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import SanityImage from '@/components/shared/SanityImage'
import PendingNote from '@/components/shared/PendingNote'
import RichText from '@/components/content/RichText'
import ArrowLink from '@/components/shared/ArrowLink'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'Vision & Priorities',
  description: 'The published development priorities of Mahmood Mamman Lagos for the Doka/Gabasawa State Constituency, Kaduna State.',
  path: '/vision',
})

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

export default async function VisionPage() {
  const priorities = await getPriorities()
  const allPending = priorities.every((p) => p.pending)

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Vision & Priorities', path: '/vision' }])} />
      <PageHeader
        eyebrow="Vision & priorities"
        title="Priorities for Doka/Gabasawa"
        intro={
          allPending
            ? 'These are the areas of focus. Each specific proposal will be published here once it has been formally approved, so that every commitment on this page can be relied upon.'
            : 'The development priorities and published proposals for the Doka/Gabasawa State Constituency.'
        }
      >
        <nav aria-label="Priorities" className="mt-10">
          <ol className="flex flex-wrap gap-2">
            {priorities.map((p) => (
              <li key={p._id}>
                <a href={`#${p.slug}`} className="inline-flex min-h-11 items-center border border-stone-300 px-4 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                  {p.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHeader>

      <div className="container-site">
        {priorities.map((p, i) => {
          const flip = i % 2 === 1
          return (
            <section key={p._id} id={p.slug} aria-labelledby={`${p.slug}-title`} className="scroll-mt-24 border-b border-stone-300 py-16 sm:py-24 last:border-b-0">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone sm:aspect-[3/2] lg:aspect-[4/5]">
                    <SanityImage image={p.image} sizes="(min-width: 1024px) 40vw, 100vw" fallbackTone={flip ? 'ink' : 'stone'} fallbackGlyph={ROMAN[i]} fallbackLabel={p.title} />
                  </div>
                  {p.image?.caption || p.image?.credit ? (
                    <p className="mt-3 text-xs text-muted">{[p.image.caption, p.image.credit && `Image: ${p.image.credit}`].filter(Boolean).join(' · ')}</p>
                  ) : null}
                </div>
                <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                  <p className="flex items-baseline gap-4">
                    <span className="font-serif text-sm italic text-gold-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="eyebrow">Priority</span>
                  </p>
                  <h2 id={`${p.slug}-title`} className="mt-4 text-headline text-ink">{p.title}</h2>
                  {p.summary ? <p className="mt-6 text-lede text-muted">{p.summary}</p> : null}
                  {p.explanation?.length ? <RichText value={p.explanation} className="mt-8" /> : null}

                  {p.proposals?.length ? (
                    <div className="mt-10">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">Published proposals</h3>
                      <ol className="mt-4 divide-y divide-stone-300 border-y border-stone-300">
                        {p.proposals.map((proposal, n) => (
                          <li key={proposal} className="grid grid-cols-[2rem_1fr] gap-3 py-4">
                            <span className="font-serif italic text-gold-700">{n + 1}.</span>
                            <span className="text-ink">{proposal}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <PendingNote className="mt-8">Specific proposals in this area will be published once they have been approved.</PendingNote>
                  )}

                  {p.beneficiaries ? (
                    <dl className="mt-8">
                      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">Intended beneficiaries</dt>
                      <dd className="mt-2 text-ink">{p.beneficiaries}</dd>
                    </dl>
                  ) : null}
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <section className="on-dark bg-ink py-16 text-paper sm:py-20">
        <div className="container-site flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl font-serif text-title">Questions or suggestions about these priorities can be sent to the office.</p>
          <ArrowLink href="/contact" variant="light" className="shrink-0">
            Contact the office
          </ArrowLink>
        </div>
      </section>
    </>
  )
}
