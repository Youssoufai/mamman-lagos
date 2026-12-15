'use client'

import Link from 'next/link'

export default function Error({ reset }) {
  return (
    <section className="container-site flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-6 max-w-3xl text-headline text-ink">This page could not be loaded.</h1>
      <p className="mt-6 max-w-xl text-lede text-muted">Please check your connection and try again. If the problem continues, return to the homepage.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => reset()} className="inline-flex min-h-12 items-center justify-center bg-ink px-6 text-paper hover:bg-ink-700">
          Try again
        </button>
        <Link href="/" className="inline-flex min-h-12 items-center justify-center border border-ink/30 px-6 text-ink hover:border-ink">
          Homepage
        </Link>
      </div>
    </section>
  )
}
