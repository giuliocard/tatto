import { cn } from '@/lib/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  glass?: boolean
  padding?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export default function Card({ children, className, glass, padding = 'md', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-lg border border-white/20 transition-shadow',
        glass ? 'glass-card' : 'bg-white',
        'shadow-sm hover:shadow-md',
        { 'p-4': padding === 'sm', 'p-6': padding === 'md', 'p-8': padding === 'lg' },
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}
