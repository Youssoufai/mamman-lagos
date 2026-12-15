import { notFound } from 'next/navigation'
import { getArticle, getArticles, getSlugs } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import { imageUrl } from '@/sanity/lib/image'
import { PERSON_NAME, SITE_URL } from '@/lib/site'
import SanityImage from '@/components/shared/SanityImage'
import FormattedDate from '@/components/shared/FormattedDate'
import RichText, { toPlainText } from '@/components/content/RichText'
import ArticleCard from '@/components/content/ArticleCard'
import ArrowLink from '@/components/shared/ArrowLink'
import ShareLinks from '@/components/content/ShareLinks'
import SampleBadge from '@/components/shared/SampleBadge'
import JsonLd from '@/components/shared/JsonLd'

export async function generateStaticParams() {
  return (await getSlugs('article')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return { title: 'Article not found', robots: { index: false } }
  return buildMetadata({
    title: article.title,
    description: article.excerpt || toPlainText(article.body).slice(0, 160),
    path: `/news/${slug}`,
    seo: article.seo,
    image: article.coverImage,
    type: 'article',
    publishedTime: article.publishedAt,
    noIndex: article.sample,
  })
}

function readingTime(blocks) {
  const words = toPlainText(blocks).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const [article, all] = await Promise.all([getArticle(slug), getArticles()])
  if (!article) notFound()

  const catSlugs = new Set((article.categories || []).map((c) => c.slug))
  const others = all.filter((a) => a.slug !== slug)
  const related = [...others.filter((a) => a.categories?.some((c) => catSlugs.has(c.slug))), ...others.filter((a) => !a.categories?.some((c) => catSlugs.has(c.slug)))].slice(0, 3)
  const url = `${SITE_URL}/news/${slug}`

  return (
    <article>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: article.title,
            datePublished: article.publishedAt,
            ...(article.coverImage?.asset ? { image: [imageUrl(article.coverImage, { width: 1200 })] } : {}),
            author: { '@type': 'Organization', name: article.author || `Office of ${PERSON_NAME}` },
            publisher: { '@type': 'Person', name: PERSON_NAME, url: SITE_URL },
            mainEntityOfPage: url,
            description: article.excerpt,
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'News', path: '/news' },
            { name: article.title, path: `/news/${slug}` },
          ]),
        ]}
      />
      <header className="container-site pt-10 sm:pt-14">
        <ArrowLink href="/news" className="text-sm">Newsroom</ArrowLink>
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
            <span>{article.kind || 'News'}</span>
            {article.categories?.map((c) => (
              <span key={c.slug} className="text-muted">· {c.title}</span>
            ))}
            <SampleBadge show={article.sample} />
          </p>
          <h1 className="mt-6 text-headline text-ink">{article.title}</h1>
          {article.excerpt ? <p className="mt-6 text-lede text-muted">{article.excerpt}</p> : null}
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted">
            <FormattedDate value={article.publishedAt} />
            <span aria-hidden="true">·</span>
            <span>{readingTime(article.body)} min read</span>
            {article.author ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{article.author}</span>
              </>
            ) : null}
          </p>
        </div>
        {article.coverImage?.asset ? (
          <figure className="mt-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone">
              <SanityImage image={article.coverImage} priority sizes="(min-width: 1312px) 76rem, 100vw" />
            </div>
            {article.coverImage.caption || article.coverImage.credit ? (
              <figcaption className="mt-3 text-sm text-muted">{[article.coverImage.caption, article.coverImage.credit && `Photo: ${article.coverImage.credit}`].filter(Boolean).join(' · ')}</figcaption>
            ) : null}
          </figure>
        ) : (
          <div className="mx-auto mt-12 h-px max-w-3xl bg-stone-300" />
        )}
      </header>

      <div className="container-site py-14 sm:py-20">
        <div className="mx-auto max-w-[42rem]">
          <RichText value={article.body} />
          <div className="mt-14 border-t border-stone-300 pt-8">
            <ShareLinks url={url} title={article.title} />
          </div>
        </div>
      </div>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-stone-300 bg-paper-50 py-16 sm:py-20">
          <div className="container-site">
            <h2 id="related-title" className="text-title text-ink">Related articles</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a._id} article={a} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
