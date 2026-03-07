export default function TopicLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Back button skeleton */}
          <div className="mb-8 h-5 w-32 animate-pulse rounded bg-neon-cyan/10" />

          {/* Header skeleton */}
          <div className="mb-8 overflow-hidden rounded-xl border border-neon-magenta/20 bg-dark-surface/50">
            <div className="h-64 animate-pulse bg-neon-magenta/5 md:h-80" />
            <div className="border-t border-neon-magenta/20 p-6">
              <div className="flex flex-wrap items-center gap-6">
                <div className="h-5 w-24 animate-pulse rounded bg-neon-cyan/10" />
                <div className="h-5 w-24 animate-pulse rounded bg-neon-magenta/10" />
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main content skeleton */}
            <div className="lg:col-span-2 space-y-8">
              <div className="rounded-xl border border-neon-cyan/20 bg-dark-surface/50 p-6">
                <div className="mb-4 h-6 w-32 animate-pulse rounded bg-neon-cyan/10" />
                <div className="space-y-3">
                  <div className="h-4 w-full animate-pulse rounded bg-foreground/5" />
                  <div className="h-4 w-full animate-pulse rounded bg-foreground/5" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-foreground/5" />
                </div>
              </div>

              <div className="rounded-xl border border-neon-cyan/20 bg-dark-surface/50 p-6">
                <div className="mb-6 h-6 w-32 animate-pulse rounded bg-neon-cyan/10" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 p-3">
                      <div className="h-24 w-32 animate-pulse rounded-lg bg-foreground/5" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-20 animate-pulse rounded bg-neon-cyan/10" />
                        <div className="h-5 w-full animate-pulse rounded bg-foreground/5" />
                        <div className="h-4 w-3/4 animate-pulse rounded bg-foreground/5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar skeleton */}
            <div className="space-y-6">
              <div className="rounded-xl border border-neon-magenta/20 bg-dark-surface/50 p-6">
                <div className="mb-6 h-6 w-32 animate-pulse rounded bg-neon-magenta/10" />
                <div className="space-y-6 pl-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i}>
                      <div className="h-3 w-24 animate-pulse rounded bg-neon-magenta/10" />
                      <div className="mt-2 h-4 w-full animate-pulse rounded bg-foreground/5" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-neon-yellow/20 bg-dark-surface/50 p-6">
                <div className="mb-4 h-6 w-32 animate-pulse rounded bg-neon-yellow/10" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="h-4 w-20 animate-pulse rounded bg-foreground/5" />
                      <div className="h-4 w-24 animate-pulse rounded bg-foreground/5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
