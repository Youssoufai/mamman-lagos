/** Verified, factual identifiers only — not statistics. */
export default function FactStrip({ campaign }) {
  const facts = [
    { term: 'Party', value: campaign.party },
    { term: 'Constituency', value: campaign.constituency },
    { term: 'State', value: campaign.state },
    { term: 'Election', value: campaign.election },
  ]
  return (
    <section aria-label="Candidacy at a glance" className="border-b border-stone-300 bg-paper-50">
      <dl className="container-site grid grid-cols-1 divide-y divide-stone-300 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div key={f.term} className={`py-6 sm:py-8 ${i % 2 === 1 ? 'sm:pl-8' : ''} ${i > 0 ? 'lg:border-l lg:border-stone-300 lg:pl-8' : ''} ${i > 1 ? 'sm:border-t sm:border-stone-300 lg:border-t-0' : ''}`}>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">{f.term}</dt>
            <dd className="mt-2 font-serif text-xl leading-snug text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
