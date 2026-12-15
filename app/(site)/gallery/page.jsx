import { getGallery } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import { GALLERY_CATEGORIES } from '@/lib/site'
import PageHeader from '@/components/shared/PageHeader'
import EmptyState from '@/components/shared/EmptyState'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'Photo Gallery',
  description: 'Photographs and video of Mahmood Mamman Lagos, published by his media office.',
  path: '/gallery',
})

export default async function GalleryPage() {
  const items = await getGallery()
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }])} />
      <PageHeader eyebrow="Media gallery" title="Gallery" intro="Authentic photographs and video from public engagements, published by the media office." />
      <section aria-label="Photographs" className="container-site py-16 sm:py-20">
        {items.length ? (
          <GalleryGrid items={items} categories={GALLERY_CATEGORIES} />
        ) : (
          <EmptyState title="No photographs have been published yet." href="/activities" linkLabel="See public activities">
            Every photograph is captioned and approved by the media office before it appears here.
          </EmptyState>
        )}
      </section>
    </>
  )
}
