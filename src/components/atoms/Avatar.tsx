import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

interface AvatarProps {
  src?: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizeMap = { sm: 32, md: 40, lg: 56, xl: 80 }
const sizeClasses = { sm: 'w-8 h-8', md: 'w-10 h-10', lg: 'w-14 h-14', xl: 'w-20 h-20' }

export default function Avatar({ src, alt, size = 'md', className }: AvatarProps) {
  const displayAlt = alt || 'Avatar utente'
  const initials = displayAlt.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  if (!src) {
    return (
      <div role="img" aria-label={displayAlt} className={cn('rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-medium', sizeClasses[size], className)}>
        <span aria-hidden="true" className={size === 'sm' ? 'text-xs' : size === 'xl' ? 'text-xl' : 'text-sm'}>{initials}</span>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={displayAlt}
      width={sizeMap[size]}
      height={sizeMap[size]}
      className={cn('rounded-full object-cover', sizeClasses[size], className)}
      unoptimized
    />
  )
}
