import { getContactDetails } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import ContactForm from '@/components/forms/ContactForm'
import SocialLinks from '@/components/shared/SocialLinks'
import JsonLd from '@/components/shared/JsonLd'

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Contact the office of Mahmood Mamman Lagos for enquiries, invitations, media requests and constituency matters.',
  path: '/contact',
})

export default async function ContactPage() {
  const contact = await getContactDetails()
  const hasDetails = contact.email || contact.phone || contact.officeAddress

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <PageHeader eyebrow="Contact" title="Write to the office" intro="For general enquiries, invitations, media requests and constituency matters. Every message is read by the office." />
      <section className="container-site grid gap-16 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="sr-only">Contact form</h2>
          <ContactForm categories={contact.enquiryCategories} />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="details-title">
          <div className="border-t-2 border-ink pt-6">
            <h2 id="details-title" className="font-serif text-2xl text-ink">Official contact details</h2>
            {hasDetails ? (
              <dl className="mt-6 space-y-6">
                {contact.email ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email</dt>
                    <dd className="mt-1 break-words"><a href={`mailto:${contact.email}`} className="text-ink link-underline">{contact.email}</a></dd>
                  </div>
                ) : null}
                {contact.phone ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Telephone</dt>
                    <dd className="mt-1"><a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="text-ink link-underline">{contact.phone}</a></dd>
                  </div>
                ) : null}
                {contact.officeAddress ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Office</dt>
                    <dd className="mt-1 whitespace-pre-line text-ink">{contact.officeAddress}</dd>
                  </div>
                ) : null}
                {contact.officeHours ? (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Office hours</dt>
                    <dd className="mt-1 text-ink">{contact.officeHours}</dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="mt-4 text-muted">Office email, telephone and address will be published here once confirmed. In the meantime, please use the form.</p>
            )}
            {contact.socialLinks?.length ? (
              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Official social media</p>
                <SocialLinks links={contact.socialLinks} className="mt-3" />
              </div>
            ) : null}
            <p className="mt-10 border-t border-stone-300 pt-6 text-sm text-muted">
              The office will never ask for payment, bank details or passwords. Please report any request of this kind made in Mahmood Mamman Lagos&apos;s name.
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}
