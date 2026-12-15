/** Loading placeholder for archive grids (shown while ?page= results stream in). */
export default function CardGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/3] bg-stone" />
          <div className="mt-5 h-3 w-1/3 bg-stone" />
          <div className="mt-3 h-6 w-4/5 bg-stone" />
          <div className="mt-2 h-6 w-3/5 bg-stone" />
        </div>
      ))}
    </div>
  )
}
