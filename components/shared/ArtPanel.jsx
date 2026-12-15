/**
 * Typographic stand-in for a photograph that has not been supplied yet.
 * Deliberately abstract: it never imitates a person, place or event.
 */
const TONES = {
  ink: 'bg-ink text-gold-300',
  stone: 'bg-stone text-gold-700',
  paper: 'bg-paper-50 text-gold-700 ring-1 ring-inset ring-stone-300',
}

export default function ArtPanel({ label, glyph, tone = 'stone', className = '', note }) {
  return (
    <div className={`relative isolate flex h-full w-full overflow-hidden ${TONES[tone]} ${className}`} role="img" aria-label={label ? `${label} (image to be supplied)` : 'Image to be supplied'}>
      <div className="pattern-rules absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute inset-4 border border-current/25 sm:inset-6" aria-hidden="true" />
      {glyph ? (
        <span aria-hidden="true" className="absolute -bottom-[0.18em] right-3 font-serif text-[clamp(6rem,22vw,14rem)] italic leading-none opacity-25 sm:right-6">
          {glyph}
        </span>
      ) : null}
      {label || note ? (
        <div className="relative mt-auto p-6 sm:p-8" aria-hidden="true">
          {label ? <p className="font-serif text-xl leading-tight sm:text-2xl">{label}</p> : null}
          {note ? <p className="mt-1 text-xs uppercase tracking-[0.16em] opacity-80">{note}</p> : null}
        </div>
      ) : null}
    </div>
  )
}
