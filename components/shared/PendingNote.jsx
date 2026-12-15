/** Marks content that is awaiting verification, without pretending it exists. */
export default function PendingNote({ children, tone = 'light', className = '' }) {
  const styles =
    tone === 'dark'
      ? 'border-ink-300/40 text-ink-300'
      : 'border-stone-300 text-muted bg-paper-50/60'
  return (
    <p className={`flex gap-3 border border-dashed px-4 py-3 text-sm leading-relaxed ${styles} ${className}`}>
      <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      <span>{children}</span>
    </p>
  )
}
