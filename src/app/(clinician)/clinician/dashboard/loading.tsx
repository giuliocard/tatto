import { Skeleton } from '@/components/states'

export default function ClinicianDashboardLoading() {
  return (
    <div className="space-y-6">
      {/* Page title */}
      <Skeleton variant="text" className="h-8 w-48" />

      {/* Stat cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg p-5 shadow-sm space-y-3">
            <Skeleton variant="text" className="h-4 w-24" />
            <Skeleton variant="text" className="h-8 w-16" />
            <Skeleton variant="text" className="h-3 w-32" />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {/* Table header */}
        <div className="border-b border-neutral-100 p-4 flex gap-4">
          <Skeleton variant="text" className="h-4 w-32" />
          <Skeleton variant="text" className="h-4 w-24" />
          <Skeleton variant="text" className="h-4 w-20" />
          <Skeleton variant="text" className="h-4 w-28" />
        </div>
        {/* Table rows */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border-b border-neutral-50 p-4 flex gap-4 items-center">
            <Skeleton variant="circular" width={32} height={32} />
            <Skeleton variant="text" className="h-4 w-40" />
            <Skeleton variant="text" className="h-4 w-24" />
            <Skeleton variant="text" className="h-4 w-20" />
            <Skeleton variant="text" className="h-4 w-28" />
          </div>
        ))}
      </div>
    </div>
  )
}
