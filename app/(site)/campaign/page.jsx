import Link from 'next/link'
import { getArticles, getCampaign, getContactDetails, getPriorities, getSiteSettings } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo'
import SanityImage from '@/components/shared/SanityImage'
import PendingNote from '@/components/shared/PendingNote'
import RichText from '@/components/content/RichText'
import ArrowLink from '@/components/shared/ArrowLink'
import ArticleCard from '@/components/content/ArticleCard'
import FormattedDate from '@/components/shared/FormattedDate'
import SocialLinks from '@/components/shared/SocialLinks'
import JsonLd from '@/components/shared/JsonLd'

export async function generateMetadata() {
  const [campaign, settings] = await Promise.all([getCampaign(), getSiteSettings()])
  return buildMetadata({
    title: 'Campaign 2027',
    description: `${settings.name} — ${campaign.party} candidate for the ${campaign.constituency}, ${campaign.state}, in the ${campaign.election}.`,
    path: '/campaign',
    seo: campaign.seo,
    image: settings.portrait,
  })
}

export default async function CampaignPage() {
  const [campaign, settings, priorities, articles, contact] = await Promise.all([getCampaign(), getSiteSettings(), getPriorities(), getArticles(), getContactDetails()])
  const approved = priorities.filter((p) => !p.pending)
  const updates = articles.slice(0, 3)

  const facts = [
    ['Candidate', settings.name],
    ['Party', campaign.party],
    ['Office sought', campaign.office],
    ['Constituency', campaign.constituency],
    ['State', campaign.state],
    ['Election', campaign.election],
  ]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Campaign 2027', path: '/campaign' }])} />

      <header className="on-dark relative overflow-hidden bg-ink text-paper">
        <div className="pattern-rules pointer-events-none absolute inset-0 text-paper opacity-[0.06]" aria-hidden="true" />
        <div className="container-site relative grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow">Campaign 2027</p>
            <h1 className="mt-6 text-display text-paper">
              Candidate for <span className="italic text-gold-300">Doka/Gabasawa</span>
            </h1>
            <p className="mt-8 max-w-xl text-lede text-paper/75">
              {campaign.introduction || `${settings.name} is the ${campaign.party} candidate for the ${campaign.constituency} in the ${campaign.election}, ${campaign.state}.`}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ArrowLink href="/vision" variant="light">
                Development priorities
              </ArrowLink>
              <ArrowLink href="/contact" variant="outline-light">
                Contact the campaign
              </ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden bg-ink-800 lg:max-w-none">
              <SanityImage image={campaign.portrait?.asset ? campaign.portrait : settings.portrait} priority sizes="(min-width: 1024px) 30vw, 20rem" fallbackTone="ink" fallbackGlyph="M" fallbackLabel={settings.name} fallbackNote="Official portrait to be supplied" />
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="candidate-title" className="border-b border-stone-300 py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Candidate information</p>
            <h2 id="candidate-title" className="mt-4 text-title text-ink">The candidacy</h2>
            <p className="mt-4 text-sm text-muted">Details as recorded for the 2027 elections. Party and candidate information should be read alongside official INEC publications.</p>
          </div>
          <dl className="grid gap-px bg-stone-300 sm:grid-cols-2 lg:col-span-8">
            {facts.map(([term, value]) => (
              <div key={term} className="bg-paper p-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">{term}</dt>
                <dd className="mt-2 font-serif text-xl text-ink">{value}</dd>
              </div>
            ))}
            <div className="bg-paper p-6 sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">Election date</dt>
              <dd className="mt-2 font-serif text-xl text-ink">
                {campaign.electionDate ? <FormattedDate value={campaign.electionDate} /> : <span className="text-muted">As scheduled by the Independent National Electoral Commission (INEC).</span>}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="statements-title" className="py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Statements</p>
            <h2 id="statements-title" className="mt-4 text-title text-ink">Published campaign statements</h2>
          </div>
          <div className="lg:col-span-8 lg:max-w-3xl">
            {campaign.statements?.length ? (
              <RichText value={campaign.statements} />
            ) : (
              <PendingNote>Official campaign statements will be published here once they are released by the campaign.</PendingNote>
            )}
            <div className="mt-8">
              <ArrowLink href="/speeches">Speeches &amp; statements archive</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="priorities-title" className="border-y border-stone-300 bg-stone/60 py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Priorities</p>
              <h2 id="priorities-title" className="mt-4 text-title text-ink">Approved development priorities</h2>
            </div>
            <ArrowLink href="/vision" className="shrink-0">The full vision</ArrowLink>
          </div>
          {approved.length ? (
            <ol className="mt-10 grid gap-px bg-stone-300 sm:grid-cols-2 lg:grid-cols-4">
              {approved.map((p, i) => (
                <li key={p._id} className="bg-paper">
                  <Link href={`/vision#${p.slug}`} className="group block h-full p-6">
                    <span className="font-serif text-sm italic text-gold-700">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mt-3 block font-serif text-2xl text-ink group-hover:text-ink-700">{p.title}</span>
                    {p.summary ? <span className="mt-2 block text-sm text-muted">{p.summary}</span> : null}
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-10">
              <p className="text-muted">Areas of focus: {priorities.map((p) => p.title).join(' · ')}.</p>
              <PendingNote className="mt-6 max-w-2xl">Specific proposals will be listed here once formally approved by the campaign.</PendingNote>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="updates-title" className="py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Updates</p>
              <h2 id="updates-title" className="mt-4 text-title text-ink">Campaign updates</h2>
            </div>
            <ArrowLink href="/news" className="shrink-0">All news</ArrowLink>
          </div>
          {updates.length ? (
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {updates.map((a) => (
                <ArticleCard key={a._id} article={a} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-muted">Campaign updates will be published in the newsroom.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="official-contact" className="on-dark bg-ink-800 py-16 text-paper sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">Official contact</p>
            <h2 id="official-contact" className="mt-4 text-title text-paper">Campaign office</h2>
            <p className="mt-4 max-w-md text-paper/70">Only the channels listed on this website are official. Please be cautious of unofficial accounts or requests for money made in the candidate&apos;s name.</p>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {contact.email ? <p><a href={`mailto:${contact.email}`} className="break-words font-serif text-xl link-underline">{contact.email}</a></p> : null}
            {contact.phone ? <p><a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="font-serif text-xl link-underline">{contact.phone}</a></p> : null}
            {contact.officeAddress ? <p className="whitespace-pre-line text-paper/80">{contact.officeAddress}</p> : null}
            <SocialLinks links={contact.socialLinks} light />
            <ArrowLink href="/contact" variant="light" className="mt-4">Send a message</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}
