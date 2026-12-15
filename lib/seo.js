import { imageUrl } from '@/sanity/lib/image'
import { PERSON_NAME, SITE_URL } from './site'

/**
 * Builds page metadata with canonical URL, Open Graph and Twitter cards.
 * CMS SEO fields (if present) override the page defaults.
 */
export function buildMetadata({ title, description, path = '/', seo, image, type = 'website', publishedTime, noIndex }) {
  const metaTitle = seo?.metaTitle || title
  const metaDescription = seo?.metaDescription || description
  const ogImage = imageUrl(seo?.ogImage, { width: 1200, height: 630 }) || imageUrl(image, { width: 1200, height: 630 })
  const images = ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: metaTitle || PERSON_NAME }] : undefined

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: metaTitle ? `${metaTitle} — ${PERSON_NAME}` : PERSON_NAME,
      description: metaDescription,
      siteName: PERSON_NAME,
      locale: 'en_NG',
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle ? `${metaTitle} — ${PERSON_NAME}` : PERSON_NAME,
      description: metaDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    ...(noIndex || seo?.noIndex ? { robots: { index: false, follow: true } } : {}),
  }
}

export function personJsonLd(settings, campaign) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: settings?.name || PERSON_NAME,
    url: SITE_URL,
    description: settings?.shortDescription,
    ...(settings?.portrait?.asset ? { image: imageUrl(settings.portrait, { width: 800 }) } : {}),
    affiliation: { '@type': 'PoliticalParty', name: campaign?.party || 'All Progressives Congress (APC)' },
    homeLocation: { '@type': 'Place', name: 'Kaduna State, Nigeria' },
  }
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}
