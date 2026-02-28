'use client'

import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const errorId = error && inputId ? `${inputId}-error` : undefined
    return (
      <div className="w-full">
        {label && <label htmlFor={inputId} className="block text-sm font-medium text-neutral-900 mb-1.5">{label}</label>}
        <div className="relative">
          {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">{icon}</span>}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            className={cn(
              'w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-neutral-900 placeholder:text-neutral-500 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
              icon && 'pl-10',
              error && 'border-error-600 focus:ring-error-600',
              className
            )}
            {...props}
          />
        </div>
        {error && <p id={errorId} className="mt-1 text-sm text-error-600">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'
export default Input
