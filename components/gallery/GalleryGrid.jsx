'use client'

import Photo from '@/components/shared/Photo'
import { useMemo, useState } from 'react'
import Lightbox from './Lightbox'

/**
 * Editorial masonry grid (CSS columns) with client-side category filters,
 * so the gallery page itself stays fully static.
 */
export default function GalleryGrid({ items, categories = [], showFilters = true }) {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const visible = useMemo(() => (filter === 'all' ? items : items.filter((i) => i.category === filter)), [items, filter])
  const used = categories.filter((c) => items.some((i) => i.category === c.value))

  return (
    <div>
      {showFilters && used.length > 1 ? (
        <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
          {[{ title: 'All', value: 'all' }, ...used].map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={filter === c.value}
              onClick={() => setFilter(c.value)}
              className={`inline-flex min-h-11 items-center border px-4 text-sm transition-colors ${filter === c.value ? 'border-ink bg-ink text-paper' : 'border-stone-300 text-ink hover:border-ink'}`}
            >
              {c.title}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {visible.map((item, i) => {
          const ratio = item.image?.asset?.metadata?.dimensions?.aspectRatio || 1
          return (
            <li key={item._id || item.image?.asset?._id || i} id={item._id} className="mb-3 break-inside-avoid sm:mb-4">
              <figure>
                <button type="button" onClick={() => setActive(i)} className="group relative block w-full overflow-hidden bg-stone" style={{ aspectRatio: ratio }}>
                  <Photo image={item.image} alt="" sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="sr-only">View larger: {item.image?.alt}</span>
                  {item.videoUrl ? <span className="absolute bottom-3 left-3 bg-ink/85 px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-paper">Video</span> : null}
                </button>
                {item.image?.caption ? <figcaption className="mt-2 text-sm leading-snug text-muted">{item.image.caption}</figcaption> : null}
              </figure>
            </li>
          )
        })}
      </ul>

      <Lightbox items={visible} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </div>
  )
}
