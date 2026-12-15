import Link from 'next/link'
import SanityImage from '../shared/SanityImage'
import FormattedDate from '../shared/FormattedDate'
import SampleBadge from '../shared/SampleBadge'

export default function ActivityCard({ activity, headingLevel = 3, wide = false }) {
  const H = `h${headingLevel}`
  return (
    <article className="group relative flex flex-col">
      <div className={`relative overflow-hidden bg-stone ${wide ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <SanityImage
          image={activity.coverImage}
          sizes={wide ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          fallbackGlyph="A"
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <FormattedDate value={activity.date} className="font-medium text-ink" />
          {activity.location ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{activity.location}</span>
            </>
          ) : null}
          <SampleBadge show={activity.sample} />
        </p>
        <H className={`mt-2 font-serif leading-snug text-ink ${wide ? 'text-title' : 'text-2xl'}`}>
          <Link href={`/activities/${activity.slug}`} className="after:absolute after:inset-0">
            {activity.title}
          </Link>
        </H>
        {activity.summary ? <p className="mt-3 line-clamp-3 text-muted">{activity.summary}</p> : null}
      </div>
    </article>
  )
}
