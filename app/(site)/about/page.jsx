import { getBiography, getCampaign, getEducation, getExperience, getSiteSettings } from '@/lib/content'
import { breadcrumbJsonLd, buildMetadata, personJsonLd } from '@/lib/seo'
import PageHeader from '@/components/shared/PageHeader'
import SanityImage from '@/components/shared/SanityImage'
import PendingNote from '@/components/shared/PendingNote'
import RichText from '@/components/content/RichText'
import ArrowLink from '@/components/shared/ArrowLink'
import JsonLd from '@/components/shared/JsonLd'

export async function generateMetadata() {
  const [bio, settings] = await Promise.all([getBiography(), getSiteSettings()])
  return buildMetadata({
    title: 'About Mahmood',
    description: bio.summary || `Biography, education and public involvement of ${settings.name}.`,
    path: '/about',
    seo: bio.seo,
    image: settings.portrait,
    type: 'profile',
  })
}

function Chapter({ id, number, title, children, aside }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-stone-300 py-14 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-serif text-sm italic text-gold-700" aria-hidden="true">{number}</p>
          <h2 id={`${id}-title`} className="mt-3 text-title text-ink">
            {title}
          </h2>
          {aside}
        </div>
        <div className="lg:col-span-8 lg:max-w-3xl">{children}</div>
      </div>
    </section>
  )
}

export default async function AboutPage() {
  const [bio, education, experience, settings, campaign] = await Promise.all([getBiography(), getEducation(), getExperience(), getSiteSettings(), getCampaign()])
  const photos = bio.photographs || []
  const secondPhoto = settings.secondaryPortrait?.asset ? settings.secondaryPortrait : photos[0]

  return (
    <>
      <JsonLd data={[personJsonLd(settings, campaign), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]} />
      <PageHeader
        eyebrow="About"
        title="Mahmood Mamman Lagos"
        intro={bio.summary || `${campaign.party} candidate for the ${campaign.constituency}, ${campaign.state}.`}
        aside={
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden bg-ink lg:ml-auto">
            <SanityImage image={settings.portrait} priority sizes="(min-width: 1024px) 24rem, 100vw" fallbackTone="ink" fallbackGlyph="M" fallbackLabel="Official portrait" fallbackNote="Photograph to be supplied" />
          </div>
        }
      >
        {!bio.summary ? (
          <PendingNote className="mt-8 max-w-xl">The full biography is being prepared and will be published once each detail has been verified.</PendingNote>
        ) : null}
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {[
              ['background', 'Background'],
              ['education', 'Education'],
              ['professional', 'Professional experience'],
              ['public-involvement', 'Public involvement'],
              ['achievements', 'Achievements'],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center text-ink link-underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="container-site pb-8">
        <Chapter id="background" number="I" title="Personal background">
          {bio.personalBackground?.length ? <RichText value={bio.personalBackground} /> : <PendingNote>Personal background — including place of birth and early life — will be added once verified.</PendingNote>}
        </Chapter>

        <Chapter id="education" number="II" title="Education">
          <ol className="divide-y divide-stone-300 border-y border-stone-300">
            {education.map((e) => (
              <li key={e._id} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <p className="font-serif text-lg italic text-gold-700">{[e.startYear, e.endYear].filter(Boolean).join(' – ') || 'Year to be confirmed'}</p>
                <div>
                  <p className="font-serif text-2xl text-ink">{e.qualification}</p>
                  <p className="mt-1 text-muted">{e.institution || 'Institution to be confirmed'}</p>
                  {e.notes ? <p className="mt-3 text-sm text-muted">{e.notes}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="professional" number="III" title="Professional experience">
          {bio.professionalJourney?.length ? <RichText value={bio.professionalJourney} className="mb-10" /> : null}
          {experience.length ? (
            <ol className="divide-y divide-stone-300 border-y border-stone-300">
              {experience.map((x) => (
                <li key={x._id} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <p className="font-serif text-lg italic text-gold-700">{[x.startYear, x.endYear || (x.startYear ? 'present' : null)].filter(Boolean).join(' – ')}</p>
                  <div>
                    <p className="font-serif text-2xl text-ink">{x.role}</p>
                    <p className="mt-1 text-muted">{x.organisation}{x.kind ? ` · ${x.kind}` : ''}</p>
                    {x.description ? <p className="mt-3 text-muted">{x.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : !bio.professionalJourney?.length ? (
            <PendingNote>Professional experience will be listed here once each role has been verified.</PendingNote>
          ) : null}
        </Chapter>

        {secondPhoto?.asset ? (
          <figure className="border-t border-stone-300 py-14 sm:py-20">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone">
              <SanityImage image={secondPhoto} sizes="(min-width: 1280px) 76rem, 100vw" />
            </div>
            {secondPhoto.caption ? <figcaption className="mt-3 text-sm text-muted">{secondPhoto.caption}</figcaption> : null}
          </figure>
        ) : null}

        <Chapter id="public-involvement" number="IV" title="Public involvement">
          {bio.publicInvolvement?.length ? (
            <RichText value={bio.publicInvolvement} />
          ) : (
            <>
              <p className="text-lede text-ink">
                {settings.name} is the {campaign.party} candidate for the {campaign.constituency}, {campaign.state}, in the {campaign.election}.
              </p>
              <PendingNote className="mt-6">Details of previous community, party and public roles will be added once verified.</PendingNote>
            </>
          )}
          <div className="mt-10">
            <ArrowLink href="/campaign">About the 2027 candidacy</ArrowLink>
          </div>
        </Chapter>

        <Chapter id="achievements" number="V" title="Achievements">
          {bio.achievements?.length ? (
            <ul className="divide-y divide-stone-300 border-y border-stone-300">
              {bio.achievements.map((a) => (
                <li key={a.title} className="py-6">
                  <p className="flex flex-wrap items-baseline gap-x-4">
                    <span className="font-serif text-2xl text-ink">{a.title}</span>
                    {a.year ? <span className="text-sm text-muted">{a.year}</span> : null}
                  </p>
                  {a.description ? <p className="mt-2 text-muted">{a.description}</p> : null}
                </li>
              ))}
            </ul>
          ) : (
            <PendingNote>Only achievements confirmed against reliable records are published. None have been added yet.</PendingNote>
          )}
        </Chapter>

        {photos.length > 1 ? (
          <section aria-labelledby="photos-title" className="border-t border-stone-300 py-14 sm:py-20">
            <h2 id="photos-title" className="text-title text-ink">Photographs</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
              {photos.slice(0, 6).map((p) => (
                <li key={p.asset?._id || p._key}>
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                      <SanityImage image={p} sizes="(min-width: 768px) 33vw, 50vw" />
                    </div>
                    {p.caption ? <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption> : null}
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  )
}
