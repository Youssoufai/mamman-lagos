'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

function isActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

/** Desktop navigation with an active-page indicator. */
export default function NavLinks({ links }) {
  const pathname = usePathname()
  return (
    <ul className="flex items-center gap-x-1 xl:gap-x-2">
      {links.map((link) => {
        const active = isActive(pathname, link.href)
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`relative inline-flex h-11 items-center whitespace-nowrap px-2.5 text-[0.9375rem] transition-colors xl:px-3 ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}
            >
              {link.label}
              <span aria-hidden="true" className={`absolute inset-x-2.5 bottom-1.5 h-px bg-gold transition-transform duration-300 xl:inset-x-3 ${active ? 'scale-x-100' : 'scale-x-0'}`} />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
