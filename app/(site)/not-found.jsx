import ArrowLink from '@/components/shared/ArrowLink'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-6 max-w-3xl text-headline text-ink">This page could not be found.</h1>
      <p className="mt-6 max-w-xl text-lede text-muted">It may have been moved, or the address may be incorrect.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ArrowLink href="/" variant="primary">Return to the homepage</ArrowLink>
        <ArrowLink href="/news" variant="outline">Visit the newsroom</ArrowLink>
      </div>
    </section>
  )
}
