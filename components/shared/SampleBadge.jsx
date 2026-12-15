/** Shown on development-only sample entries so they cannot be mistaken for real records. */
export default function SampleBadge({ show }) {
  if (!show) return null
  return (
    <span className="inline-flex items-center border border-signal/40 bg-signal/5 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-signal">
      Sample — not real
    </span>
  )
}
