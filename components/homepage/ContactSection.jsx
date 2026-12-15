import ArrowLink from '../shared/ArrowLink'
import SocialLinks from '../shared/SocialLinks'

export default function ContactSection({ contact }) {
  return (
    <section aria-labelledby="contact-title" className="on-dark relative overflow-hidden bg-ink-800 py-20 text-paper sm:py-28">
      <div className="pattern-rules pointer-events-none absolute inset-y-0 right-0 w-1/2 text-paper opacity-[0.07]" aria-hidden="true" />
      <div className="container-site relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="flex items-baseline gap-4">
            <span className="font-serif text-sm italic text-gold-300" aria-hidden="true">07</span>
            <span className="eyebrow">Contact</span>
          </p>
          <h2 id="contact-title" className="mt-4 text-headline text-paper">
            Write to the office of Mahmood Mamman Lagos
          </h2>
          <p className="mt-6 max-w-xl text-lede text-paper/70">
            For enquiries, invitations, media requests and constituency matters.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ArrowLink href="/contact" variant="light">
              Send a message
            </ArrowLink>
            <ArrowLink href="/campaign" variant="outline-light">
              Campaign 2027
            </ArrowLink>
          </div>
        </div>
        <dl className="space-y-6 self-end border-t border-paper/15 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {contact.email ? (
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-paper/55">Email</dt>
              <dd className="mt-1 break-words font-serif text-xl"><a href={`mailto:${contact.email}`} className="link-underline">{contact.email}</a></dd>
            </div>
          ) : null}
          {contact.phone ? (
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-paper/55">Telephone</dt>
              <dd className="mt-1 font-serif text-xl"><a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="link-underline">{contact.phone}</a></dd>
            </div>
          ) : null}
          {contact.officeAddress ? (
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-paper/55">Office</dt>
              <dd className="mt-1 whitespace-pre-line text-paper/85">{contact.officeAddress}</dd>
            </div>
          ) : null}
          {!contact.email && !contact.phone && !contact.officeAddress ? (
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-paper/55">Official channels</dt>
              <dd className="mt-2 text-paper/75">Office contact details will be published once confirmed. Messages sent through the contact form reach the media office directly.</dd>
            </div>
          ) : null}
          {contact.socialLinks?.length ? (
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-paper/55">Social media</dt>
              <dd className="mt-3">
                <SocialLinks links={contact.socialLinks} light />
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  )
}
