import ButterflyIcon from './ButterflyIcon'
import { cn } from '@/lib/utils/cn'

interface TattoLogoProps {
  size?: 'sm' | 'md' | 'lg'
  dark?: boolean
  className?: string
}

export default function TattoLogo({ size = 'md', dark, className }: TattoLogoProps) {
  const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-14 h-14' }
  const textSizes = { sm: 'text-lg', md: 'text-2xl', lg: 'text-3xl' }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <ButterflyIcon className={sizes[size]} color={dark ? '#E8F4F4' : '#3A7575'} />
      <span className={cn('font-bold font-lora', textSizes[size], dark ? 'text-white' : 'text-primary-900')}>
        Tatto
      </span>
    </div>
  )
}
