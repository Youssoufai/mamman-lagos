import Link from 'next/link'
import SectionHeading from '../shared/SectionHeading'
import ArrowLink from '../shared/ArrowLink'

/** Priorities as an editorial index on navy, rather than a card grid. */
export default function VisionSection({ priorities }) {
  const anyApproved = priorities.some((p) => !p.pending)
  return (
    <section aria-labelledby="vision-title" className="on-dark bg-ink py-20 text-paper sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              dark
              number="03"
              eyebrow="Vision"
              id="vision-title"
              title="Development priorities"
              intro={
                anyApproved
                  ? 'The areas of focus and published proposals for the Doka/Gabasawa State Constituency.'
                  : 'The areas of focus for the constituency. Detailed proposals will be published here as they are approved.'
              }
            />
            <div className="mt-10">
              <ArrowLink href="/vision" variant="outline-light">
                Explore the vision
              </ArrowLink>
            </div>
          </div>
        </div>
        <ol className="border-t border-paper/15 lg:col-span-8">
          {priorities.map((p, i) => (
            <li key={p._id} className="group relative border-b border-paper/15">
              <Link href={`/vision#${p.slug}`} className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[4rem_1fr_auto] sm:py-8">
                <span className="font-serif text-sm italic text-gold-300" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block font-serif text-[clamp(1.5rem,1.2rem+1.3vw,2.375rem)] leading-tight text-paper transition-colors group-hover:text-gold-300">{p.title}</span>
                  <span className="mt-2 block max-w-xl text-[0.9375rem] text-paper/65">
                    {p.pending ? 'Proposals to be published.' : p.summary}
                  </span>
                </span>
                <span aria-hidden="true" className="text-paper/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-300">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
