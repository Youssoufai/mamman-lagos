import SectionHeading from '../shared/SectionHeading'
import ArrowLink from '../shared/ArrowLink'
import SanityImage from '../shared/SanityImage'
import EmptyState from '../shared/EmptyState'

/** A fixed, art-directed mosaic of up to five images. */
const SLOTS = [
  'col-span-2 row-span-2 sm:col-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1 hidden sm:block',
  'col-span-1 row-span-1 hidden sm:block',
]

export default function GallerySection({ items }) {
  const featured = (items.some((i) => i.featured) ? items.filter((i) => i.featured) : items).slice(0, 5)
  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading number="06" eyebrow="Media gallery" id="gallery-title" title="Photographs and video" />
          {featured.length ? (
            <ArrowLink href="/gallery" className="shrink-0">
              Open the gallery
            </ArrowLink>
          ) : null}
        </div>
        <div className="mt-14">
          {featured.length ? (
            <ul className="grid auto-rows-[9rem] grid-cols-2 gap-2 sm:auto-rows-[12rem] sm:grid-cols-4 sm:gap-3 lg:auto-rows-[15rem]">
              {featured.map((item, i) => (
                <li key={item._id} className={`relative overflow-hidden bg-stone ${SLOTS[i]}`}>
                  <a href={`/gallery#${item._id}`} className="group block h-full w-full">
                    <SanityImage image={item.image} sizes={i === 0 ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 25vw, 50vw'} className="transition-transform duration-700 group-hover:scale-[1.04]" />
                    {item.videoUrl ? (
                      <span className="absolute bottom-3 left-3 bg-ink/85 px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-paper">Video</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState compact title="Photographs and video will appear here." href="/gallery" linkLabel="Visit the gallery">
              Only authentic, captioned photographs approved by the media office are published.
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  )
}
