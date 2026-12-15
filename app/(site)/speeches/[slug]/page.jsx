import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSlugs, getSpeech, getSpeeches } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import { PERSON_NAME, SITE_URL } from '@/lib/site'
import FormattedDate, { formatDate } from '@/components/shared/FormattedDate'
import RichText, { toPlainText } from '@/components/content/RichText'
import VideoEmbed from '@/components/content/VideoEmbed'
import ArrowLink from '@/components/shared/ArrowLink'
import ShareLinks from '@/components/content/ShareLinks'
import SampleBadge from '@/components/shared/SampleBadge'
import JsonLd from '@/components/shared/JsonLd'

export async function generateStaticParams() {
  return (await getSlugs('speech')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const speech = await getSpeech(slug)
  if (!speech) return { title: 'Speech not found', robots: { index: false } }
  return buildMetadata({
    title: speech.title,
    description: speech.summary || toPlainText(speech.transcript).slice(0, 160),
    path: `/speeches/${slug}`,
    seo: speech.seo,
    type: 'article',
    noIndex: speech.sample,
  })
}

export default async function SpeechPage({ params }) {
  const { slug } = await params
  const [speech, all] = await Promise.all([getSpeech(slug), getSpeeches()])
  if (!speech) notFound()
  const index = all.findIndex((s) => s.slug === slug)
  const newer = index > 0 ? all[index - 1] : null
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : null
  const url = `${SITE_URL}/speeches/${slug}`

  return (
    <article>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: speech.title,
            datePublished: speech.date,
            author: { '@type': 'Person', name: PERSON_NAME },
            mainEntityOfPage: url,
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Speeches', path: '/speeches' },
            { name: speech.title, path: `/speeches/${slug}` },
          ]),
        ]}
      />
      <header className="border-b border-stone-300">
        <div className="container-site pb-12 pt-10 sm:pb-16 sm:pt-14">
          <ArrowLink href="/speeches" className="text-sm">All speeches</ArrowLink>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                {speech.kind || 'Speech'} <SampleBadge show={speech.sample} />
              </p>
              <h1 className="mt-5 text-headline text-ink">{speech.title}</h1>
              {speech.summary ? <p className="mt-6 text-lede text-muted">{speech.summary}</p> : null}
            </div>
            <dl className="space-y-4 self-end border-t border-stone-300 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Date</dt>
                <dd className="mt-1 font-serif text-xl text-ink"><FormattedDate value={speech.date} /></dd>
              </div>
              {speech.event ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Event</dt>
                  <dd className="mt-1 font-serif text-xl text-ink">{speech.event}</dd>
                </div>
              ) : null}
              {speech.location ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Location</dt>
                  <dd className="mt-1 text-ink">{speech.location}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      <div className="container-site py-14 sm:py-20">
        <div className="mx-auto max-w-[42rem]">
          {speech.videoUrl ? (
            <div className="mb-12">
              <VideoEmbed url={speech.videoUrl} title={speech.title} />
            </div>
          ) : null}
          {speech.audioUrl ? (
            <p className="mb-12">
              <a href={speech.audioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-ink px-5 text-ink hover:bg-ink hover:text-paper">
                Listen to the audio recording <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
          ) : null}
          <h2 className="mb-8 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">Transcript</h2>
          <RichText value={speech.transcript} />
          <p className="mt-12 text-sm text-muted">
            Delivered {formatDate(speech.date)}
            {speech.event ? `, ${speech.event}` : ''}.
          </p>
          <div className="mt-10 border-t border-stone-300 pt-8">
            <ShareLinks url={url} title={speech.title} />
          </div>
        </div>
      </div>

      {newer || older ? (
        <nav aria-label="More speeches" className="border-t border-stone-300">
          <div className="container-site grid sm:grid-cols-2">
            {older ? (
              <Link href={`/speeches/${older.slug}`} className="group block py-8 sm:pr-8">
                <span className="text-xs uppercase tracking-[0.16em] text-muted">← Earlier</span>
                <span className="mt-2 block font-serif text-xl text-ink group-hover:text-ink-700">{older.title}</span>
              </Link>
            ) : <span />}
            {newer ? (
              <Link href={`/speeches/${newer.slug}`} className="group block border-t border-stone-300 py-8 text-right sm:border-l sm:border-t-0 sm:pl-8">
                <span className="text-xs uppercase tracking-[0.16em] text-muted">Later →</span>
                <span className="mt-2 block font-serif text-xl text-ink group-hover:text-ink-700">{newer.title}</span>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
    </article>
  )
}
