import { cn } from '@/lib/utils/cn'
import { ChevronRight } from 'lucide-react'

interface ListItemProps {
  title: string
  subtitle?: string
  left?: React.ReactNode
  right?: React.ReactNode
  onClick?: () => void
  showArrow?: boolean
  className?: string
}

export default function ListItem({ title, subtitle, left, right, onClick, showArrow, className }: ListItemProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 p-4 rounded-lg transition-colors',
        onClick && 'cursor-pointer hover:bg-neutral-50',
        className
      )}
    >
      {left}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-neutral-900 truncate">{title}</p>
        {subtitle && <p className="text-sm text-neutral-500 truncate">{subtitle}</p>}
      </div>
      {right}
      {showArrow && <ChevronRight className="h-4 w-4 text-neutral-500 shrink-0" />}
    </div>
  )
}
