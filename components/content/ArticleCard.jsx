import Link from 'next/link'
import SanityImage from '../shared/SanityImage'
import FormattedDate from '../shared/FormattedDate'
import SampleBadge from '../shared/SampleBadge'

export default function ArticleCard({ article, layout = 'stack', headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const href = `/news/${article.slug}`
  if (layout === 'row') {
    return (
      <article className="group grid grid-cols-[1fr_6.5rem] gap-5 border-t border-stone-300 py-6 sm:grid-cols-[1fr_10rem]">
        <div>
          <Meta article={article} />
          <H className="mt-2 font-serif text-xl leading-snug text-ink sm:text-2xl">
            <Link href={href} className="after:absolute after:inset-0 relative group-hover:text-ink-700">
              {article.title}
            </Link>
          </H>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-stone">
          <SanityImage image={article.coverImage} sizes="160px" fallbackGlyph="N" className="transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      </article>
    )
  }
  return (
    <article className="group relative">
      <div className="relative aspect-[3/2] overflow-hidden bg-stone">
        <SanityImage image={article.coverImage} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" fallbackGlyph="N" className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-5">
        <Meta article={article} />
        <H className="mt-2 font-serif text-2xl leading-snug text-ink">
          <Link href={href} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </H>
        {article.excerpt ? <p className="mt-3 line-clamp-3 text-muted">{article.excerpt}</p> : null}
      </div>
    </article>
  )
}

function Meta({ article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
      <span>{article.kind || 'News'}</span>
      <span aria-hidden="true" className="h-px w-4 bg-stone-300" />
      <FormattedDate value={article.publishedAt} short className="text-muted" />
      <SampleBadge show={article.sample} />
    </p>
  )
}
