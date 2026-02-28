import { Skeleton } from '@/components/states'

export default function MessagesLoading() {
  return (
    <div className="space-y-6">
      {/* Page title */}
      <Skeleton variant="text" className="h-8 w-36" />

      {/* Search bar skeleton */}
      <Skeleton variant="rectangular" className="h-10 w-full max-w-md" />

      {/* Chat list */}
      <div className="bg-white rounded-lg shadow-sm divide-y divide-neutral-50">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-4 flex items-center gap-3">
            <Skeleton variant="circular" width={44} height={44} />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton variant="text" className="h-4 w-32" />
                <Skeleton variant="text" className="h-3 w-12" />
              </div>
              <Skeleton variant="text" className="h-3 w-48" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
