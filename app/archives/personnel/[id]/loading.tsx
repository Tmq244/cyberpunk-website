import { ScanlineOverlay } from "@/components/scanline-overlay"
import { Navbar } from "@/components/navbar"

export default function Loading() {
  return (
    <main className="min-h-screen bg-dark-bg text-foreground">
      <ScanlineOverlay />
      <Navbar />

      {/* Hero Skeleton */}
      <section className="relative min-h-[60vh] overflow-hidden bg-dark-surface/30">
        <div className="container mx-auto px-4 pb-12 pt-32">
          <div className="mb-8 h-6 w-32 animate-pulse rounded bg-neon-cyan/20" />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end">
            {/* Profile Image Skeleton */}
            <div className="h-64 w-64 shrink-0 animate-pulse rounded-lg bg-neon-yellow/10" />

            {/* Info Skeleton */}
            <div className="flex-1 space-y-4">
              <div className="flex gap-3">
                <div className="h-6 w-16 animate-pulse rounded bg-neon-yellow/20" />
                <div className="h-6 w-24 animate-pulse rounded bg-orange-500/20" />
              </div>
              <div className="h-12 w-80 animate-pulse rounded bg-neon-yellow/20" />
              <div className="h-8 w-48 animate-pulse rounded bg-neon-cyan/20" />
              <div className="h-6 w-64 animate-pulse rounded bg-muted/20" />
              <div className="flex gap-4">
                <div className="h-5 w-32 animate-pulse rounded bg-muted/20" />
                <div className="h-5 w-32 animate-pulse rounded bg-muted/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Skeleton */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              {/* Summary Skeleton */}
              <div className="rounded-lg border border-neon-yellow/20 bg-dark-surface/50 p-6">
                <div className="mb-4 h-6 w-32 animate-pulse rounded bg-neon-yellow/20" />
                <div className="space-y-2">
                  <div className="h-4 w-full animate-pulse rounded bg-muted/20" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-muted/20" />
                  <div className="h-4 w-4/6 animate-pulse rounded bg-muted/20" />
                </div>
              </div>

              {/* Background Skeleton */}
              <div className="rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-6">
                <div className="mb-4 h-6 w-40 animate-pulse rounded bg-neon-cyan/20" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-4 w-full animate-pulse rounded bg-muted/20" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-muted/20" />
                      <div className="h-4 w-4/6 animate-pulse rounded bg-muted/20" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Skeleton */}
              <div className="rounded-lg border border-neon-magenta/20 bg-dark-surface/50 p-6">
                <div className="mb-6 h-6 w-48 animate-pulse rounded bg-neon-magenta/20" />
                <div className="space-y-6 pl-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="space-y-1">
                      <div className="h-4 w-16 animate-pulse rounded bg-neon-magenta/20" />
                      <div className="h-5 w-32 animate-pulse rounded bg-muted/30" />
                      <div className="h-4 w-48 animate-pulse rounded bg-muted/20" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Skeleton */}
            <div className="space-y-6">
              <div className="rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-4">
                <div className="mb-3 h-5 w-16 animate-pulse rounded bg-neon-cyan/20" />
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-6 w-16 animate-pulse rounded bg-neon-cyan/10" />
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-neon-magenta/20 bg-dark-surface/50 p-4">
                <div className="mb-3 h-5 w-16 animate-pulse rounded bg-neon-magenta/20" />
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-5 w-full animate-pulse rounded bg-muted/20" />
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-neon-yellow/20 bg-dark-surface/50 p-4">
                <div className="mb-3 h-5 w-24 animate-pulse rounded bg-neon-yellow/20" />
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="space-y-1">
                        <div className="h-4 w-24 animate-pulse rounded bg-muted/30" />
                        <div className="h-3 w-16 animate-pulse rounded bg-muted/20" />
                      </div>
                      <div className="h-5 w-12 animate-pulse rounded bg-muted/20" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
