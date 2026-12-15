/** Numbered editorial section heading. */
export default function SectionHeading({ number, eyebrow, title, intro, as: Tag = 'h2', id, dark = false, className = '' }) {
  return (
    <header className={`max-w-3xl ${dark ? 'on-dark' : ''} ${className}`}>
      <div className="flex items-baseline gap-4">
        {number ? (
          <span className={`font-serif text-sm italic ${dark ? 'text-gold-300' : 'text-gold-700'}`} aria-hidden="true">
            {number}
          </span>
        ) : null}
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      </div>
      <Tag id={id} className={`mt-4 text-headline ${dark ? 'text-paper' : 'text-ink'}`}>
        {title}
      </Tag>
      {intro ? <p className={`mt-5 text-lede ${dark ? 'text-paper/75' : 'text-muted'}`}>{intro}</p> : null}
    </header>
  )
}
