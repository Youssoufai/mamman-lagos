import Link from 'next/link'
import SectionHeading from '../shared/SectionHeading'
import ArrowLink from '../shared/ArrowLink'
import { toPlainText } from '../content/RichText'

function excerpt(blocks, length = 220) {
  const text = toPlainText(blocks)
  if (!text) return null
  return text.length > length ? `${text.slice(0, length).replace(/\s+\S*$/, '')}…` : text
}

export default function AboutSection({ biography, education, experience }) {
  const columns = [
    { title: 'Personal background', anchor: 'background', text: excerpt(biography.personalBackground) },
    {
      title: 'Education',
      anchor: 'education',
      content: (
        <ul className="space-y-3">
          {education.map((e) => (
            <li key={e._id}>
              <p className="font-serif text-xl text-ink">{e.qualification}</p>
              <p className="text-sm text-muted">{e.institution || 'Institution to be confirmed'}{e.endYear ? ` · ${e.endYear}` : ''}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Professional journey',
      anchor: 'professional',
      text: excerpt(biography.professionalJourney) || (experience[0] ? `${experience[0].role}, ${experience[0].organisation}.` : null),
    },
    { title: 'Public involvement', anchor: 'public-involvement', text: excerpt(biography.publicInvolvement) },
  ]

  return (
    <section aria-labelledby="about-title" className="border-t border-stone-300 bg-stone/60 py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading number="02" eyebrow="About" id="about-title" title="Background, education and public life" />
          <ArrowLink href="/about" className="shrink-0">
            Full biography
          </ArrowLink>
        </div>
        <div className="mt-14 grid gap-px bg-stone-300 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((c) => (
            <article key={c.title} className="relative flex flex-col bg-paper p-6 sm:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">{c.title}</h3>
              <div className="mt-5 flex-1">
                {c.content ? c.content : c.text ? <p className="text-muted">{c.text}</p> : <p className="text-sm italic text-muted">Awaiting verified details.</p>}
              </div>
              <Link href={`/about#${c.anchor}`} className="mt-8 inline-flex min-h-11 items-center text-sm text-ink link-underline self-start">
                Read more<span className="sr-only"> about {c.title.toLowerCase()}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
