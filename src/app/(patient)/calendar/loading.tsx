import { Skeleton } from '@/components/states'

export default function CalendarLoading() {
  return (
    <div className="space-y-6">
      {/* Page title + month navigation */}
      <div className="flex items-center justify-between">
        <Skeleton variant="text" className="h-8 w-36" />
        <div className="flex items-center gap-2">
          <Skeleton variant="rectangular" width={32} height={32} />
          <Skeleton variant="text" className="h-5 w-28" />
          <Skeleton variant="rectangular" width={32} height={32} />
        </div>
      </div>

      {/* Calendar grid */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} variant="text" className="h-4 mx-auto w-8" />
          ))}
        </div>

        {/* Calendar day cells */}
        {Array.from({ length: 5 }).map((_, row) => (
          <div key={row} className="grid grid-cols-7 gap-1 mb-1">
            {Array.from({ length: 7 }).map((_, col) => (
              <div key={col} className="aspect-square p-1">
                <Skeleton variant="rectangular" className="h-full w-full" />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Upcoming appointments */}
      <div className="space-y-3">
        <Skeleton variant="text" className="h-5 w-40" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-3">
            <Skeleton variant="rectangular" width={48} height={48} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" className="h-4 w-40" />
              <Skeleton variant="text" className="h-3 w-28" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
