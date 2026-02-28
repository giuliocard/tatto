'use client'

import { cn } from '@/lib/utils/cn'

interface RadioProps {
  name: string
  value: string | number
  label: string
  checked: boolean
  onChange: (value: string | number) => void
  className?: string
}

export default function Radio({ name, value, label, checked, onChange, className }: RadioProps) {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer group', className)}>
      <div className={cn(
        'w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center',
        checked ? 'border-primary-600 bg-primary-600' : 'border-neutral-300 group-hover:border-primary-500'
      )}>
        {checked && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      <span className="text-sm text-neutral-900">{label}</span>
    </label>
  )
}
