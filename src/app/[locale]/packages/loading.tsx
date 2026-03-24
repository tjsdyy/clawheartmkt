export default function PackagesLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-bg-tertiary" />
        <div className="mt-2 h-4 w-72 animate-pulse rounded bg-bg-tertiary" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-40 animate-pulse rounded-xl border border-border bg-bg-tertiary" />
        ))}
      </div>
    </div>
  );
}
