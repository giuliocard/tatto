'use client'

import { SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, placeholder, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const errorId = error && selectId ? `${selectId}-error` : undefined
    return (
      <div className="w-full">
        {label && <label htmlFor={selectId} className="block text-sm font-medium text-neutral-900 mb-1.5">{label}</label>}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            className={cn(
              'w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-neutral-900 appearance-none transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
              error && 'border-error-600 focus:ring-error-600',
              className
            )}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 pointer-events-none" />
        </div>
        {error && <p id={errorId} className="mt-1 text-sm text-error-600">{error}</p>}
      </div>
    )
  }
)
Select.displayName = 'Select'
export default Select
