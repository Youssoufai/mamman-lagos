'use client'

import Photo from '@/components/shared/Photo'
import { useState } from 'react'
import Lightbox from './Lightbox'

/** Uniform photo grid for an activity, opening into the lightbox. */
export default function PhotoSet({ images, location, date }) {
  const [active, setActive] = useState(null)
  const items = images.filter((img) => img?.asset).map((image) => ({ image, location, date }))
  if (!items.length) return null
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {items.map((item, i) => (
          <li key={item.image.asset._id || i}>
            <button type="button" onClick={() => setActive(i)} className="group relative block aspect-square w-full overflow-hidden bg-stone">
              <Photo image={item.image} alt="" sizes="(min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span className="sr-only">View larger: {item.image.alt}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </>
  )
}
