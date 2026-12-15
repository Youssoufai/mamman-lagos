import Link from 'next/link'
import { getContactDetails } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import PendingNote from '@/components/shared/PendingNote'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How the official website of Mahmood Mamman Lagos collects, uses and protects personal information.',
  path: '/privacy',
})

/*
 * LEGAL REVIEW REQUIRED before launch. Text in [square brackets] must be
 * completed and the whole policy checked against the Nigeria Data
 * Protection Act 2023 by a qualified adviser.
 */
const LAST_UPDATED = '[Date of approval]'

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-24 border-t border-stone-300 py-10">
      <h2 id={`${id}-t`} className="text-title text-ink">{title}</h2>
      <div className="prose-editorial mt-5">{children}</div>
    </section>
  )
}

export default async function PrivacyPage() {
  const contact = await getContactDetails()
  const email = contact.email || '[official contact email]'

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" intro="This policy explains what personal information this website collects, why, and how it is protected.">
        <p className="mt-6 text-sm text-muted">Last updated: {LAST_UPDATED}</p>
        <PendingNote className="mt-6 max-w-2xl">
          Items shown in [square brackets] are awaiting confirmation and legal review before this policy takes effect.
        </PendingNote>
      </PageHeader>

      <div className="container-site grid gap-12 py-10 lg:grid-cols-12">
        <nav aria-label="Sections" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-2 border-t border-stone-300 pt-10 text-sm">
            {[
              ['who', 'Who we are'],
              ['collect', 'Information we collect'],
              ['use', 'How we use it'],
              ['basis', 'Lawful basis'],
              ['sharing', 'Sharing'],
              ['retention', 'Retention'],
              ['security', 'Security'],
              ['rights', 'Your rights'],
              ['cookies', 'Cookies'],
              ['changes', 'Changes'],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted hover:text-ink">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lg:col-span-8 lg:col-start-5 lg:max-w-3xl">
          <Section id="who" title="Who we are">
            <p>
              This website is operated by the office of Mahmood Mamman Lagos (&ldquo;we&rdquo;, &ldquo;us&rdquo;). The data controller is [legal name of the
              responsible person or campaign organisation], [registered address]. Questions about this policy can be sent to {email} or through the{' '}
              <Link href="/contact">contact page</Link>.
            </p>
          </Section>

          <Section id="collect" title="Information we collect">
            <p>We collect only the information you choose to give us, and a minimum of technical information needed to run the website:</p>
            <ul>
              <li><strong>Contact form:</strong> your name, email address, enquiry type, subject and message, and whether you have opted in to receive updates.</li>
              <li><strong>Technical data:</strong> your IP address is processed briefly to prevent spam and abuse of the contact form. It is not stored with your message.</li>
              <li><strong>Hosting logs:</strong> our hosting provider [Vercel Inc.] may keep standard server logs (such as IP address, browser type and pages requested) for security and reliability.</li>
            </ul>
            <p>We do not use advertising trackers, and we do not knowingly collect information from children.</p>
          </Section>

          <Section id="use" title="How we use your information">
            <ul>
              <li>To read and respond to your message.</li>
              <li>To send occasional updates by email, <strong>only</strong> if you ticked the optional box. We never add anyone to a mailing list or messaging group (including WhatsApp groups) without explicit consent.</li>
              <li>To protect the website against spam, fraud and misuse.</li>
            </ul>
            <p>We do not sell your information, and we do not use it for automated decision-making or profiling.</p>
          </Section>

          <Section id="basis" title="Lawful basis">
            <p>
              Under the Nigeria Data Protection Act 2023, we process contact-form information on the basis of your consent and our legitimate interest in
              responding to enquiries. Updates are sent only with your consent, which you may withdraw at any time. [Confirm with legal adviser.]
            </p>
          </Section>

          <Section id="sharing" title="Who we share it with">
            <p>Your message is stored with our content management provider, Sanity ([Sanity AS / Sanity Inc.]), and the website is hosted by [Vercel Inc.]. These providers process data on our behalf and may store it outside Nigeria, subject to appropriate safeguards.</p>
            <p>We do not share your information with any other third party unless required by law.</p>
          </Section>

          <Section id="retention" title="How long we keep it">
            <p>Contact messages are kept for up to [12 months] after the enquiry is resolved and then deleted. If you opted in to updates, your email address is kept until you unsubscribe.</p>
          </Section>

          <Section id="security" title="Security">
            <p>Messages are transmitted over an encrypted (HTTPS) connection and stored in an access-controlled system available only to authorised members of the office.</p>
          </Section>

          <Section id="rights" title="Your rights">
            <p>You may ask to access, correct or delete your personal information, withdraw consent, or object to its processing. Write to {email}. You may also complain to the Nigeria Data Protection Commission (NDPC).</p>
          </Section>

          <Section id="cookies" title="Cookies">
            <p>
              This website does not use advertising or tracking cookies. Embedded videos load only when you press play, and are served from
              youtube-nocookie.com. [If analytics are added later, describe them here before enabling.]
            </p>
          </Section>

          <Section id="changes" title="Changes to this policy">
            <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed.</p>
          </Section>
        </div>
      </div>
    </>
  )
}
