import SectionHeading from '../shared/SectionHeading'
import ArrowLink from '../shared/ArrowLink'
import EmptyState from '../shared/EmptyState'
import ActivityCard from '../content/ActivityCard'

export default function ActivitiesSection({ activities }) {
  const [lead, ...rest] = activities
  return (
    <section aria-labelledby="activities-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading number="04" eyebrow="Public activities" id="activities-title" title="Engagements and visits" />
          {activities.length ? (
            <ArrowLink href="/activities" className="shrink-0">
              All activities
            </ArrowLink>
          ) : null}
        </div>
        <div className="mt-14">
          {lead ? (
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <ActivityCard activity={lead} wide />
              </div>
              <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {rest.slice(0, 2).map((a) => (
                  <ActivityCard key={a._id} activity={a} />
                ))}
              </div>
            </div>
          ) : (
            <EmptyState compact title="Public activities will be recorded here." href="/activities" linkLabel="Visit the activities archive">
              Verified engagements, with dates, locations and photographs, are published by the media office.
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  )
}
