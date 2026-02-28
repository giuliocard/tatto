'use client'

import { cn } from '@/lib/utils/cn'
import { Checkbox } from '@/components/atoms'

interface ConsentCardProps {
  title: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
  required?: boolean
  className?: string
}

export default function ConsentCard({ title, description, checked, onChange, required, className }: ConsentCardProps) {
  return (
    <div className={cn(
      'p-4 rounded-lg border transition-colors',
      checked ? 'border-primary-600 bg-primary-50' : 'border-neutral-300 bg-white',
      className
    )}>
      <Checkbox
        label={title + (required ? ' *' : '')}
        checked={checked}
        onChange={onChange}
      />
      <p className="mt-2 ml-8 text-sm text-neutral-500">{description}</p>
    </div>
  )
}
