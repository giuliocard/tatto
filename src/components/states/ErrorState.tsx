import { cn } from '@/lib/utils/cn'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/atoms'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  className?: string
}

export default function ErrorState({ title = 'Si è verificato un errore', message, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" aria-live="assertive" className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="p-4 bg-error-50 rounded-full mb-4">
        <AlertCircle className="h-8 w-8 text-error-600" />
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h3>
      {message && <p className="mt-2 text-sm text-neutral-500 max-w-sm">{message}</p>}
      {onRetry && <Button onClick={onRetry} variant="outline" className="mt-6" size="sm">Riprova</Button>}
    </div>
  )
}
