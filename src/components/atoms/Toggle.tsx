'use client'

import { cn } from '@/lib/utils/cn'

interface ToggleProps {
  enabled: boolean
  onChange: (enabled: boolean) => void
  label?: string
  className?: string
}

export default function Toggle({ enabled, onChange, label, className }: ToggleProps) {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={cn(
          'relative w-11 h-6 rounded-full transition-colors',
          enabled ? 'bg-primary-600' : 'bg-neutral-300'
        )}
      >
        <span className={cn(
          'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform',
          enabled && 'translate-x-5'
        )} />
      </button>
      {label && <span className="text-sm text-neutral-900">{label}</span>}
    </label>
  )
}
