export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-muted rounded-full animate-pulse" />
            <div className="w-32 h-6 bg-muted rounded animate-pulse" />
          </div>
          <div className="w-8 h-8 bg-muted rounded-full animate-pulse" />
        </div>
      </div>

      {/* Notifications skeleton */}
      <div className="p-4 space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-4 border rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-muted rounded animate-pulse mt-1" />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-muted rounded-full animate-pulse" />
                  <div className="w-48 h-4 bg-muted rounded animate-pulse" />
                </div>
                <div className="w-20 h-3 bg-muted rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}