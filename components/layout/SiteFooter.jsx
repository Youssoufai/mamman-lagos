import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getContactDetails, getNavigation, getSiteSettings } from '@/lib/content'
import { DEFAULT_FOOTER_NAV } from '@/lib/site'
import Wordmark from '../navigation/Wordmark'
import SocialLinks from '../shared/SocialLinks'

export default async function SiteFooter() {
  'use cache'
  cacheLife('hours')
  const [nav, contact, settings] = await Promise.all([getNavigation(), getContactDetails(), getSiteSettings()])
  const links = nav?.footerLinks?.length ? nav.footerLinks : DEFAULT_FOOTER_NAV
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark bg-ink-900 text-paper">
      <div className="container-site grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Wordmark light />
          <p className="mt-6 max-w-sm text-paper/70">{settings.shortDescription}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-4">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center text-[0.9375rem] text-paper/85 hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow">Office</p>
          <address className="mt-5 space-y-2 not-italic text-[0.9375rem] text-paper/85">
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="block break-words hover:text-paper">
                {contact.email}
              </a>
            ) : null}
            {contact.phone ? (
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="block hover:text-paper">
                {contact.phone}
              </a>
            ) : null}
            {contact.officeAddress ? <p className="whitespace-pre-line">{contact.officeAddress}</p> : null}
            {!contact.email && !contact.phone && !contact.officeAddress ? (
              <p className="text-paper/60">Official contact details will be published here. Messages can be sent through the contact page.</p>
            ) : null}
          </address>
          <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center border-b border-gold-300 text-[0.9375rem] text-paper">
            Send a message
          </Link>
          <SocialLinks links={contact.socialLinks} light className="mt-8" />
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Mahmood Mamman Lagos. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/contact" className="hover:text-paper">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
