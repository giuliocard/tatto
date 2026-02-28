'use client'

import { cn } from '@/lib/utils/cn'
import { Check } from 'lucide-react'

interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  className?: string
}

export default function Checkbox({ label, checked, onChange, className }: CheckboxProps) {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer group', className)}>
      <div className={cn(
        'w-5 h-5 rounded border-2 transition-all flex items-center justify-center',
        checked ? 'border-primary-600 bg-primary-600' : 'border-neutral-300 group-hover:border-primary-500'
      )}>
        {checked && <Check className="w-3 h-3 text-white" />}
      </div>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="sr-only" />
      <span className="text-sm text-neutral-900">{label}</span>
    </label>
  )
}
