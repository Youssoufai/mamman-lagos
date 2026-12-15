import ArrowLink from '../shared/ArrowLink'
import PendingNote from '../shared/PendingNote'

export default function IntroSection({ homepage, biography }) {
  const text = homepage.introduction || biography.summary
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-28">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="flex items-baseline gap-4">
            <span className="font-serif text-sm italic text-gold-700" aria-hidden="true">01</span>
            <span className="eyebrow">Introduction</span>
          </p>
          <h2 id="intro-title" className="sr-only">Introduction</h2>
        </div>
        <div className="lg:col-span-9">
          {text ? (
            <p className="font-serif text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.3] text-ink">{text}</p>
          ) : (
            <>
              <p className="font-serif text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.3] text-ink">
                Mahmood Mamman Lagos is the All Progressives Congress candidate for the Doka/Gabasawa State Constituency in the Kaduna State House of Assembly elections of 2027.
              </p>
              <PendingNote className="mt-8 max-w-2xl">
                A fuller introduction will be published here once it has been verified and approved.
              </PendingNote>
            </>
          )}
          <div className="mt-10">
            <ArrowLink href="/about">Read the full biography</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
