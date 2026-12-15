import Link from 'next/link'

/** Typographic wordmark — no emblem, by design. */
export default function Wordmark({ light = false, className = '' }) {
  return (
    <Link href="/" className={`group inline-flex flex-col leading-none ${className}`} aria-label="Mahmood Mamman Lagos — home">
      <span className={`whitespace-nowrap font-serif text-[1.3125rem] tracking-[-0.01em] sm:text-[1.4375rem] ${light ? 'text-paper' : 'text-ink'}`}>
        Mahmood <span className="italic">Mamman</span> Lagos
      </span>
      <span className={`mt-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.24em] ${light ? 'text-gold-300' : 'text-gold-700'}`}>
        Official website
      </span>
    </Link>
  )
}
