import { getSitemapEntries } from '@/lib/content'
import { SITE_URL } from '@/lib/site'

const STATIC_ROUTES = [
  ['/', 1, 'weekly'],
  ['/about', 0.9, 'monthly'],
  ['/vision', 0.9, 'monthly'],
  ['/campaign', 0.9, 'weekly'],
  ['/news', 0.8, 'daily'],
  ['/activities', 0.8, 'weekly'],
  ['/speeches', 0.7, 'weekly'],
  ['/gallery', 0.6, 'weekly'],
  ['/contact', 0.5, 'yearly'],
  ['/privacy', 0.2, 'yearly'],
]

export default async function sitemap() {
  const { articles = [], activities = [], speeches = [] } = (await getSitemapEntries()) || {}
  const dynamic = [
    ...articles.map((d) => ({ url: `${SITE_URL}/news/${d.slug}`, lastModified: d.updated, changeFrequency: 'monthly', priority: 0.7 })),
    ...activities.map((d) => ({ url: `${SITE_URL}/activities/${d.slug}`, lastModified: d.updated, changeFrequency: 'monthly', priority: 0.6 })),
    ...speeches.map((d) => ({ url: `${SITE_URL}/speeches/${d.slug}`, lastModified: d.updated, changeFrequency: 'yearly', priority: 0.6 })),
  ]
  return [
    ...STATIC_ROUTES.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, changeFrequency, priority })),
    ...dynamic,
  ]
}
