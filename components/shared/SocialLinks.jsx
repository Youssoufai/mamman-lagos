const LABELS = {
  facebook: 'Facebook',
  x: 'X',
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
  whatsapp: 'WhatsApp Channel',
}

/** Text-labelled social links (clearer than icon-only links). */
export default function SocialLinks({ links, light = false, className = '' }) {
  if (!links?.length) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Official social media">
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener noreferrer me"
            className={`inline-flex min-h-10 items-center border px-3.5 text-sm transition-colors ${light ? 'border-paper/25 text-paper/85 hover:border-paper hover:text-paper' : 'border-stone-300 text-ink hover:border-ink'}`}
          >
            {LABELS[l.platform] || l.platform}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
