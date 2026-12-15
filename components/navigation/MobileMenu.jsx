'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/**
 * Full-screen mobile menu. Closes on navigation and Escape, locks page
 * scroll while open, and returns focus to the toggle when closed.
 */
export default function MobileMenu({ links }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const [lastPath, setLastPath] = useState(pathname)

  // Close when the route changes (adjusting state during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('a, button')
        const first = toggleRef.current
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 -mr-2 inline-flex h-11 items-center gap-3 px-2 text-sm font-medium text-ink"
      >
        <span>{open ? 'Close' : 'Menu'}</span>
        <span aria-hidden="true" className="relative block h-3 w-6">
          <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
          <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
        </span>
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-paper"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-6">
          <ul className="divide-y divide-stone-300 border-y border-stone-300">
            {links.map((link, i) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
              return (
                <li key={link.href}>
                  <Link href={link.href} aria-current={active ? 'page' : undefined} className="flex min-h-14 items-baseline justify-between gap-4 py-3">
                    <span className={`font-serif text-[1.75rem] leading-tight ${active ? 'italic text-ink' : 'text-ink'}`}>{link.label}</span>
                    <span className="font-serif text-sm italic text-gold-700" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center justify-center bg-ink px-6 text-paper">
            Contact the office
          </Link>
        </nav>
      </div>
    </div>
  )
}
