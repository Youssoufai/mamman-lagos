import Link from 'next/link'
import { Suspense } from 'react'
import { getArticles, getCategories } from '@/lib/content'
import { paginate } from '@/lib/paginate'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import ArticleCard from '@/components/content/ArticleCard'
import Pagination from '@/components/content/Pagination'
import CardGridSkeleton from '@/components/content/CardGridSkeleton'
import SanityImage from '@/components/shared/SanityImage'
import FormattedDate from '@/components/shared/FormattedDate'
import SampleBadge from '@/components/shared/SampleBadge'
import ArrowLink from '@/components/shared/ArrowLink'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'News & Media',
  description: 'Official news, announcements and press releases from the media office of Mahmood Mamman Lagos.',
  path: '/news',
})

export default function NewsPage({ searchParams }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'News', path: '/news' }])} />
      <PageHeader eyebrow="News & media" title="Newsroom" intro="Official news, announcements and press releases.">
        <p className="mt-6 text-muted">
          Looking for speeches?{' '}
          <Link href="/speeches" className="text-ink link-underline">
            Read speeches and statements
          </Link>
        </p>
      </PageHeader>
      <section aria-label="Articles" className="container-site py-16 sm:py-20">
        <Suspense fallback={<CardGridSkeleton />}>
          <NewsArchive searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  )
}

async function NewsArchive({ searchParams }) {
  const [{ page: rawPage, category }, all, categories] = await Promise.all([searchParams, getArticles(), getCategories()])
  if (!all.length) {
    return (
      <EmptyState title="No articles have been published yet." href="/contact" linkLabel="Media enquiries">
        News, announcements and press releases will be published here by the media office.
      </EmptyState>
    )
  }

  const activeCategory = typeof category === 'string' ? category : null
  const filtered = activeCategory ? all.filter((a) => a.categories?.some((c) => c.slug === activeCategory)) : all
  const featured = !activeCategory ? all.find((a) => a.featured) || all[0] : null
  const rest = featured ? filtered.filter((a) => a._id !== featured._id) : filtered
  const { page, totalPages, items } = paginate(rest, rawPage)

  return (
    <>
      {featured && page === 1 ? <FeaturedArticle article={featured} /> : null}

      {categories.length ? (
        <nav aria-label="Categories" className="mb-12 flex flex-wrap gap-2 border-b border-stone-300 pb-8">
          {[{ title: 'All', slug: null }, ...categories].map((c) => {
            const active = (c.slug || null) === activeCategory
            return (
              <Link
                key={c.slug || 'all'}
                href={c.slug ? `/news?category=${c.slug}` : '/news'}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center border px-4 text-sm transition-colors ${active ? 'border-ink bg-ink text-paper' : 'border-stone-300 text-ink hover:border-ink'}`}
              >
                {c.title}
              </Link>
            )
          })}
        </nav>
      ) : null}

      {items.length ? (
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a._id} article={a} headingLevel={2} />
          ))}
        </div>
      ) : (
        <p className="text-muted">{activeCategory ? 'No articles in this category yet.' : 'No further articles.'}</p>
      )}
      <Pagination basePath="/news" page={page} totalPages={totalPages} query={activeCategory ? { category: activeCategory } : {}} />
    </>
  )
}

function FeaturedArticle({ article }) {
  return (
    <article className="group relative mb-16 grid gap-8 border-b border-stone-300 pb-16 lg:grid-cols-12 lg:gap-12">
      <div className="relative aspect-[3/2] overflow-hidden bg-stone lg:col-span-7">
        <SanityImage image={article.coverImage} priority sizes="(min-width: 1024px) 58vw, 100vw" fallbackTone="ink" fallbackGlyph="N" className="transition-transform duration-700 group-hover:scale-[1.02]" />
      </div>
      <div className="flex flex-col justify-center lg:col-span-5">
        <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
          <span>Featured · {article.kind || 'News'}</span>
          <SampleBadge show={article.sample} />
        </p>
        <h2 className="mt-4 text-headline text-ink">
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <FormattedDate value={article.publishedAt} className="mt-4 text-sm text-muted" />
        {article.excerpt ? <p className="mt-5 text-lede text-muted">{article.excerpt}</p> : null}
        <div className="mt-8">
          <ArrowLink href={`/news/${article.slug}`} aria-hidden="true" tabIndex={-1}>
            Read the article
          </ArrowLink>
        </div>
      </div>
    </article>
  )
}
