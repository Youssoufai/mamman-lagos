import Link from 'next/link'
import { getNavigation } from '@/lib/content'
import { DEFAULT_NAV } from '@/lib/site'
import Wordmark from '../navigation/Wordmark'
import NavLinks from '../navigation/NavLinks'
import MobileMenu from '../navigation/MobileMenu'

export default async function SiteHeader() {
  const nav = await getNavigation()
  const links = nav?.mainLinks?.length ? nav.mainLinks : DEFAULT_NAV
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">
        Skip to main content
      </a>
      <header className="sticky top-0 z-50 border-b border-stone-300 bg-paper">
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
          <Wordmark />
          <nav aria-label="Main" className="hidden xl:block">
            <NavLinks links={links} />
          </nav>
          <Link
            href="/contact"
            className="hidden h-11 items-center border border-ink px-5 text-[0.9375rem] text-ink transition-colors hover:bg-ink hover:text-paper xl:inline-flex"
          >
            Contact
          </Link>
          <MobileMenu links={[...links, ...(links.some((l) => l.href === '/contact') ? [] : [{ label: 'Contact', href: '/contact' }])]} />
        </div>
      </header>
    </>
  )
}
