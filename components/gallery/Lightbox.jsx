'use client'

import Photo from '@/components/shared/Photo'
import { useCallback, useEffect, useRef } from 'react'

/**
 * Accessible full-size viewer built on the native <dialog> element:
 * focus is trapped and Escape closes it natively. Adds ←/→ keys,
 * swipe gestures and visible previous/next controls.
 */
export default function Lightbox({ items, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const touchX = useRef(null)
  const open = index !== null && index >= 0
  const item = open ? items[index] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Ensure the dialog closes if the route is hidden (Cache Components keeps routes mounted).
  useEffect(() => () => dialogRef.current?.open && dialogRef.current.close(), [])

  const go = useCallback(
    (delta) => {
      if (!open) return
      onChange((index + delta + items.length) % items.length)
    },
    [open, index, items.length, onChange],
  )

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-label={item ? `Image ${index + 1} of ${items.length}` : 'Image viewer'}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-900 p-0 text-paper backdrop:bg-ink-900/95"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      {item ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm text-paper/70" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button type="button" onClick={() => dialogRef.current?.close()} className="inline-flex h-11 items-center gap-2 px-3 text-sm hover:text-gold-300" autoFocus>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Photo image={item.image} sizes="100vw" className="object-contain" />
            {items.length > 1 ? (
              <>
                <button type="button" onClick={() => go(-1)} className="absolute left-0 top-1/2 flex h-16 w-12 -translate-y-1/2 items-center justify-center bg-ink-900/60 text-2xl hover:text-gold-300 sm:w-16" aria-label="Previous image">
                  ←
                </button>
                <button type="button" onClick={() => go(1)} className="absolute right-0 top-1/2 flex h-16 w-12 -translate-y-1/2 items-center justify-center bg-ink-900/60 text-2xl hover:text-gold-300 sm:w-16" aria-label="Next image">
                  →
                </button>
              </>
            ) : null}
          </div>
          <div className="px-4 py-4 sm:px-6">
            <p className="max-w-3xl font-serif text-lg">{item.image.caption || item.image.alt}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-paper/55">
              {[item.location, item.date, item.image.credit && `Photo: ${item.image.credit}`].filter(Boolean).join(' · ')}
            </p>
            {item.videoUrl ? (
              <a href={item.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-gold-300 link-underline">
                Watch the video (opens in a new tab)
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
