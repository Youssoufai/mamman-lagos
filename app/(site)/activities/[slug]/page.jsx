import { notFound } from 'next/navigation'
import { getActivities, getActivity, getSlugs } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import SanityImage from '@/components/shared/SanityImage'
import FormattedDate, { formatDate } from '@/components/shared/FormattedDate'
import RichText, { toPlainText } from '@/components/content/RichText'
import VideoEmbed from '@/components/content/VideoEmbed'
import PhotoSet from '@/components/gallery/PhotoSet'
import ActivityCard from '@/components/content/ActivityCard'
import ArrowLink from '@/components/shared/ArrowLink'
import ShareLinks from '@/components/content/ShareLinks'
import SampleBadge from '@/components/shared/SampleBadge'
import JsonLd from '@/components/shared/JsonLd'

export async function generateStaticParams() {
  return (await getSlugs('activity')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const activity = await getActivity(slug)
  if (!activity) return { title: 'Activity not found', robots: { index: false } }
  return buildMetadata({
    title: activity.title,
    description: activity.summary || toPlainText(activity.body).slice(0, 160) || `${activity.title} — ${formatDate(activity.date)}`,
    path: `/activities/${slug}`,
    seo: activity.seo,
    image: activity.coverImage,
    type: 'article',
    noIndex: activity.sample,
  })
}

export default async function ActivityPage({ params }) {
  const { slug } = await params
  const [activity, all] = await Promise.all([getActivity(slug), getActivities()])
  if (!activity) notFound()

  const more = all.filter((a) => a.slug !== slug).slice(0, 3)
  const url = `${SITE_URL}/activities/${slug}`

  return (
    <article>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Activities', path: '/activities' },
            { name: activity.title, path: `/activities/${slug}` },
          ]),
        ]}
      />
      <header className="border-b border-stone-300">
        <div className="container-site pb-10 pt-10 sm:pt-14">
          <ArrowLink href="/activities" className="text-sm">All activities</ArrowLink>
          <div className="mt-8 max-w-4xl">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <FormattedDate value={activity.date} className="font-semibold uppercase tracking-[0.14em] text-gold-700" />
              {activity.location ? <span>{activity.location}</span> : null}
              <SampleBadge show={activity.sample} />
            </p>
            <h1 className="mt-5 text-headline text-ink">{activity.title}</h1>
            {activity.summary ? <p className="mt-6 max-w-3xl text-lede text-muted">{activity.summary}</p> : null}
          </div>
        </div>
        {activity.coverImage?.asset ? (
          <figure className="container-site pb-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone">
              <SanityImage image={activity.coverImage} priority sizes="(min-width: 1312px) 76rem, 100vw" />
            </div>
            {activity.coverImage.caption ? <figcaption className="mt-3 text-sm text-muted">{activity.coverImage.caption}</figcaption> : null}
          </figure>
        ) : null}
      </header>

      <div className="container-site grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:max-w-3xl">
          <RichText value={activity.body} />
          {activity.videoUrl ? (
            <section aria-labelledby="video-title" className="mt-14">
              <h2 id="video-title" className="mb-5 text-title text-ink">Video</h2>
              <VideoEmbed url={activity.videoUrl} title={activity.title} />
            </section>
          ) : null}
          {activity.gallery?.length ? (
            <section aria-labelledby="photos-title" className="mt-14">
              <h2 id="photos-title" className="mb-5 text-title text-ink">Photographs</h2>
              <PhotoSet images={activity.gallery} location={activity.location} date={formatDate(activity.date)} />
            </section>
          ) : null}
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-8 border-t border-stone-300 pt-6 lg:sticky lg:top-28">
            <dl className="space-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Date</dt>
                <dd className="mt-1 font-serif text-xl text-ink"><FormattedDate value={activity.date} /></dd>
              </div>
              {activity.location ? (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Location</dt>
                  <dd className="mt-1 font-serif text-xl text-ink">{activity.location}</dd>
                </div>
              ) : null}
            </dl>
            <ShareLinks url={url} title={activity.title} />
          </div>
        </aside>
      </div>

      {more.length ? (
        <section aria-labelledby="more-title" className="border-t border-stone-300 bg-paper-50 py-16 sm:py-20">
          <div className="container-site">
            <h2 id="more-title" className="text-title text-ink">More activities</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((a) => (
                <ActivityCard key={a._id} activity={a} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
