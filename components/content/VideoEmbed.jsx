'use client'

import { useState } from 'react'

function youtubeId(url) {
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1)
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/shorts/') || u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2]
      return u.searchParams.get('v')
    }
  } catch {}
  return null
}

/**
 * Click-to-load video. Nothing is fetched from YouTube until the visitor
 * chooses to play, which saves data on mobile connections and avoids
 * third-party cookies (uses youtube-nocookie.com).
 */
export default function VideoEmbed({ url, title = 'Video' }) {
  const [active, setActive] = useState(false)
  const id = youtubeId(url)

  if (!id) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 border border-stone-300 bg-paper-50 p-5 text-ink hover:border-ink">
        <PlayGlyph />
        <span>
          <span className="block font-serif text-xl">Watch the video</span>
          <span className="text-sm text-muted">Opens on the original platform (new tab)</span>
        </span>
      </a>
    )
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-ink">
      {active ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setActive(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-paper">
          <span className="pattern-rules absolute inset-0 text-paper opacity-20" aria-hidden="true" />
          <PlayGlyph light />
          <span className="relative text-sm uppercase tracking-[0.16em]">Play video: {title}</span>
          <span className="relative text-xs text-paper/60">Loads from YouTube</span>
        </button>
      )}
    </div>
  )
}

function PlayGlyph({ light = false }) {
  return (
    <span aria-hidden="true" className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105 ${light ? 'border-paper/60' : 'border-ink/40'}`}>
      <svg viewBox="0 0 12 14" className="ml-0.5 h-4 w-4" fill="currentColor">
        <path d="M0 0l12 7-12 7z" />
      </svg>
    </span>
  )
}
