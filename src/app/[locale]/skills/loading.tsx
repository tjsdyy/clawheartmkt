export default function SkillsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <div className="h-8 w-32 animate-pulse rounded-lg bg-bg-tertiary" />
        <div className="mt-2 h-4 w-64 animate-pulse rounded bg-bg-tertiary" />
      </div>
      <div className="flex gap-8">
        <div className="hidden lg:block w-44 shrink-0 space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-9 animate-pulse rounded-lg bg-bg-tertiary" />
          ))}
        </div>
        <div className="flex-1 space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-5 w-24 animate-pulse rounded bg-bg-tertiary" />
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="h-10 animate-pulse rounded-lg bg-bg-tertiary" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
