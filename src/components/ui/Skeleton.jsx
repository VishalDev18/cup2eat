export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-2xl bg-brand-cream-dark/80 ${className}`}
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8" aria-busy="true">
      <Skeleton className="mx-auto h-6 w-36 rounded-full" />
      <Skeleton className="mx-auto mt-4 h-12 w-3/4 max-w-xl" />
      <Skeleton className="mx-auto mt-4 h-5 w-2/3 max-w-lg" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="rounded-3xl bg-white p-4 shadow-soft">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="mt-4 h-6 w-2/3" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-5 h-10 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
