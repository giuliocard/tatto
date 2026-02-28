import { cn } from '@/lib/utils/cn'
import { Inbox } from 'lucide-react'
import { Button } from '@/components/atoms'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export default function EmptyState({ icon, title, description, actionLabel, onAction, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="p-4 bg-neutral-50 rounded-full mb-4">
        {icon || <Inbox className="h-8 w-8 text-neutral-500" />}
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h3>
      {description && <p className="mt-2 text-sm text-neutral-500 max-w-sm">{description}</p>}
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-6" size="sm">{actionLabel}</Button>
      )}
    </div>
  )
}
