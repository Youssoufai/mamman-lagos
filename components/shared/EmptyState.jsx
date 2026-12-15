import ArrowLink from './ArrowLink'

/** Designed empty state for archives that have no published entries yet. */
export default function EmptyState({ title, children, href, linkLabel, compact = false, dark = false }) {
  return (
    <div className={`relative overflow-hidden border ${dark ? 'border-paper/20 text-paper' : 'border-stone-300 bg-paper-50'} ${compact ? 'px-6 py-8 sm:px-8' : 'px-6 py-14 sm:px-12 sm:py-20'}`}>
      <div className={`pattern-rules pointer-events-none absolute inset-y-0 right-0 w-1/3 ${dark ? 'text-paper opacity-30' : 'text-gold opacity-40'}`} aria-hidden="true" />
      <div className="relative max-w-xl">
        <p className={`font-serif ${compact ? 'text-2xl' : 'text-title'} ${dark ? 'text-paper' : 'text-ink'}`}>{title}</p>
        {children ? <p className={`mt-3 ${dark ? 'text-paper/70' : 'text-muted'}`}>{children}</p> : null}
        {href ? (
          <div className="mt-6">
            <ArrowLink href={href} variant={dark ? 'text-light' : 'text'}>
              {linkLabel}
            </ArrowLink>
          </div>
        ) : null}
      </div>
    </div>
  )
}
