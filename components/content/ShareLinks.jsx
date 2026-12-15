/** Plain share links — no third-party scripts or trackers. */
export default function ShareLinks({ url, title }) {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: 'X', href: `https://x.com/intent/post?text=${t}&url=${u}` },
    { label: 'Email', href: `mailto:?subject=${t}&body=${u}` },
  ]
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Share</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border border-stone-300 px-4 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {l.label}
              <span className="sr-only"> (share this page)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
