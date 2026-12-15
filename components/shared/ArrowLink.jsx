import Link from 'next/link'

const VARIANTS = {
  primary: 'bg-ink text-paper hover:bg-ink-700 px-6 py-3.5',
  light: 'bg-paper text-ink hover:bg-stone px-6 py-3.5',
  outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper px-6 py-3.5',
  'outline-light': 'border border-paper/40 text-paper hover:bg-paper hover:text-ink px-6 py-3.5',
  text: 'text-ink link-underline',
  'text-light': 'text-paper link-underline',
}

export function Arrow({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 12" className={`h-3 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M0 6h18M13 1l5 5-5 5" />
    </svg>
  )
}

export default function ArrowLink({ href, children, variant = 'text', className = '', ...props }) {
  const external = /^https?:\/\//.test(href)
  const cls = `group inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-medium transition-colors duration-300 ${VARIANTS[variant]} ${className}`
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>
        <span>{children}</span>
        <Arrow />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...props}>
      <span>{children}</span>
      <Arrow />
    </Link>
  )
}
