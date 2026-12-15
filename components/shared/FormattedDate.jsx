/** Dates are shown in Nigerian time (WAT) using British-style ordering. */
export function formatDate(value, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!value) return ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00+01:00`) : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', ...opts }).format(date)
}

export default function FormattedDate({ value, short = false, className = '' }) {
  if (!value) return null
  const opts = short ? { day: 'numeric', month: 'short', year: 'numeric' } : undefined
  return (
    <time dateTime={value} className={className}>
      {formatDate(value, opts)}
    </time>
  )
}
