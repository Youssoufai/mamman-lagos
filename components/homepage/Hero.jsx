import ArrowLink from '../shared/ArrowLink'
import SanityImage from '../shared/SanityImage'

export default function Hero({ settings, homepage, campaign }) {
  const portrait = homepage.heroImage?.asset ? homepage.heroImage : settings.portrait
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-stone-300">
      <div className="container-site relative grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center lg:col-span-7 lg:pr-6">
          <p className="eyebrow">{campaign.state} · Nigeria</p>
          <h1 id="hero-title" className="mt-6 text-display text-ink">
            <span className="block">Mahmood</span>
            <span className="block italic text-ink-700">Mamman</span>
            <span className="block">Lagos</span>
          </h1>
          <p className="mt-8 max-w-xl text-lede text-muted">{homepage.heroIntroduction}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ArrowLink href="/about" variant="primary">
              Read his biography
            </ArrowLink>
            <ArrowLink href="/vision" variant="outline">
              Vision &amp; priorities
            </ArrowLink>
          </div>
        </div>

        <figure className="relative lg:col-span-5">
          <div aria-hidden="true" className="absolute left-1/2 top-0 aspect-[4/5] w-full max-w-md translate-x-[calc(-50%+0.875rem)] translate-y-3.5 border border-gold/60 sm:translate-x-[calc(-50%+1.25rem)] sm:translate-y-5 lg:max-w-none" />
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-ink lg:max-w-none">
            <SanityImage
              image={portrait}
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
              fallbackTone="ink"
              fallbackGlyph="M"
              fallbackLabel="Official portrait"
              fallbackNote="Photograph to be supplied"
            />
          </div>
          <figcaption className="mx-auto mt-8 flex max-w-md items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-muted lg:max-w-none">
            <span>{campaign.constituency}</span>
            <span className="shrink-0 font-semibold text-gold-700">APC · 2027</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
