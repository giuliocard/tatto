import { cn } from '@/lib/utils/cn'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  className?: string
}

export default function StatCard({ label, value, change, changeLabel, icon, className }: StatCardProps) {
  return (
    <div className={cn('glass-card rounded-lg p-6 border border-white/20', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-neutral-500">{label}</p>
          <p className="mt-1 text-2xl font-bold text-neutral-900 font-lora">{value}</p>
        </div>
        {icon && <div className="p-2 bg-primary-50 rounded-md text-primary-600">{icon}</div>}
      </div>
      {change !== undefined && (
        <div className="mt-3 flex items-center gap-1.5">
          {change >= 0 ? <TrendingUp className="h-4 w-4 text-success-600" /> : <TrendingDown className="h-4 w-4 text-error-600" />}
          <span className={cn('text-sm font-medium', change >= 0 ? 'text-success-600' : 'text-error-600')}>
            {change > 0 ? '+' : ''}{change}%
          </span>
          {changeLabel && <span className="text-sm text-neutral-500">{changeLabel}</span>}
        </div>
      )}
    </div>
  )
}
