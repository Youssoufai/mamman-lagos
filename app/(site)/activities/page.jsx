import { Suspense } from 'react'
import { getActivities } from '@/lib/content'
import { paginate } from '@/lib/paginate'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import ActivityCard from '@/components/content/ActivityCard'
import Pagination from '@/components/content/Pagination'
import CardGridSkeleton from '@/components/content/CardGridSkeleton'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'Public Activities',
  description: 'A record of the public engagements, visits and community activities of Mahmood Mamman Lagos.',
  path: '/activities',
})

export default function ActivitiesPage({ searchParams }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Activities', path: '/activities' }])} />
      <PageHeader eyebrow="Public activities" title="Activities" intro="A record of public engagements, visits and community activities, with verified dates and locations." />
      <section aria-label="Activity archive" className="container-site py-16 sm:py-20">
        <Suspense fallback={<CardGridSkeleton />}>
          <ActivityArchive searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  )
}

async function ActivityArchive({ searchParams }) {
  const [{ page: rawPage }, all] = await Promise.all([searchParams, getActivities()])
  if (!all.length) {
    return (
      <EmptyState title="No activities have been published yet." href="/news" linkLabel="Read the latest news">
        Engagements are added by the media office once dates, locations and photographs have been confirmed.
      </EmptyState>
    )
  }
  const { page, totalPages, items } = paginate(all, rawPage)
  return (
    <>
      <p className="mb-10 text-sm text-muted" aria-live="polite">
        {all.length} {all.length === 1 ? 'activity' : 'activities'}
        {totalPages > 1 ? ` · Page ${page} of ${totalPages}` : ''}
      </p>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <ActivityCard key={a._id} activity={a} headingLevel={2} />
        ))}
      </div>
      <Pagination basePath="/activities" page={page} totalPages={totalPages} />
    </>
  )
}
