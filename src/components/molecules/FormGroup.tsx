import { cn } from '@/lib/utils/cn'

interface FormGroupProps {
  label: string
  htmlFor?: string
  error?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

export default function FormGroup({ label, htmlFor, error, required, children, className }: FormGroupProps) {
  const errorId = error && htmlFor ? `${htmlFor}-error` : undefined
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-neutral-900 mb-1.5">
        {label}{required && <span className="text-error-600 ml-0.5" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> (obbligatorio)</span>}
      </label>
      {children}
      {error && <p id={errorId} role="alert" className="mt-1 text-sm text-error-600">{error}</p>}
    </div>
  )
}
