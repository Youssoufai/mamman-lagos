/** Header used at the top of every inner page. */
export default function PageHeader({ eyebrow, title, intro, children, aside }) {
  return (
    <header className="border-b border-stone-300 bg-paper">
      <div className="container-site grid gap-10 pb-12 pt-12 sm:pb-16 sm:pt-16 lg:grid-cols-12 lg:pb-20 lg:pt-24">
        <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="mt-5 text-display text-ink">{title}</h1>
          {intro ? <p className="mt-7 max-w-2xl text-lede text-muted">{intro}</p> : null}
          {children}
        </div>
        {aside ? <div className="lg:col-span-5 lg:pl-8">{aside}</div> : null}
      </div>
    </header>
  )
}
