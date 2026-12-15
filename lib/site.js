/** Static site constants. Editorial content lives in Sanity; this is structural. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export const PERSON_NAME = 'Mahmood Mamman Lagos'

export const DEFAULT_NAV = [
  { label: 'About', href: '/about' },
  { label: 'Vision', href: '/vision' },
  { label: 'Activities', href: '/activities' },
  { label: 'News', href: '/news' },
  { label: 'Speeches', href: '/speeches' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Campaign 2027', href: '/campaign' },
]

export const DEFAULT_FOOTER_NAV = [
  { label: 'About Mahmood', href: '/about' },
  { label: 'Vision & priorities', href: '/vision' },
  { label: 'Public activities', href: '/activities' },
  { label: 'News & media', href: '/news' },
  { label: 'Speeches & statements', href: '/speeches' },
  { label: 'Photo gallery', href: '/gallery' },
  { label: 'Campaign 2027', href: '/campaign' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy policy', href: '/privacy' },
]

export const PAGE_SIZE = 9

export const GALLERY_CATEGORIES = [
  { title: 'Portraits', value: 'portraits' },
  { title: 'Community', value: 'community' },
  { title: 'Campaign', value: 'campaign' },
  { title: 'Events', value: 'events' },
  { title: 'Media', value: 'media' },
]
