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
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-neutral-900 mb-1.5">
        {label}{required && <span className="text-error-600 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-error-600">{error}</p>}
    </div>
  )
}
