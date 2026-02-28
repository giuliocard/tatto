import { cn } from '@/lib/utils/cn'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  children: React.ReactNode
  className?: string
}

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      {
        'bg-neutral-50 text-neutral-900': variant === 'default',
        'bg-success-50 text-success-600': variant === 'success',
        'bg-warning-50 text-warning-600': variant === 'warning',
        'bg-error-50 text-error-600': variant === 'error',
        'bg-info-50 text-info-600': variant === 'info',
      },
      className
    )}>
      {children}
    </span>
  )
}
