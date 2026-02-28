import { cn } from '@/lib/utils/cn'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/atoms'

interface SuccessStateProps {
  title: string
  message?: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export default function SuccessState({ title, message, actionLabel, onAction, className }: SuccessStateProps) {
  return (
    <div role="status" aria-live="polite" className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="p-4 bg-success-50 rounded-full mb-4">
        <CheckCircle className="h-8 w-8 text-success-600" />
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h3>
      {message && <p className="mt-2 text-sm text-neutral-500 max-w-sm">{message}</p>}
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-6" size="sm">{actionLabel}</Button>
      )}
    </div>
  )
}
