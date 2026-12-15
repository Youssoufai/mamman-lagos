import Link from 'next/link'

/** Numbered pagination using ?page= links (works without JavaScript). */
export default function Pagination({ basePath, page, totalPages, query = {} }) {
  if (totalPages <= 1) return null
  const href = (p) => {
    const params = new URLSearchParams({ ...query, ...(p > 1 ? { page: String(p) } : {}) })
    const qs = params.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <nav aria-label="Pagination" className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300 pt-6">
      {page > 1 ? (
        <Link href={href(page - 1)} className="inline-flex min-h-11 items-center text-ink link-underline" rel="prev">
          ← Newer
        </Link>
      ) : (
        <span />
      )}
      <ol className="flex flex-wrap gap-1">
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={href(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`flex h-11 w-11 items-center justify-center text-sm ${p === page ? 'bg-ink text-paper' : 'text-ink hover:bg-stone'}`}
            >
              {p}
            </Link>
          </li>
        ))}
      </ol>
      {page < totalPages ? (
        <Link href={href(page + 1)} className="inline-flex min-h-11 items-center text-ink link-underline" rel="next">
          Older →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}
