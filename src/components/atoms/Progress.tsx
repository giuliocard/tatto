import { cn } from '@/lib/utils/cn'

interface ProgressProps {
  value: number
  max?: number
  label?: string
  className?: string
}

export default function Progress({ value, max = 100, label, className }: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100)
  return (
    <div className={cn('w-full', className)}>
      {label && <div className="flex justify-between mb-1"><span className="text-sm text-neutral-500">{label}</span><span className="text-sm font-medium text-neutral-900">{Math.round(percentage)}%</span></div>}
      <div className="w-full h-2 bg-neutral-50 rounded-full overflow-hidden">
        <div className="h-full bg-primary-600 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
