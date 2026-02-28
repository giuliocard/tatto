'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'

interface NavItemProps {
  href: string
  icon: React.ReactNode
  label: string
  dark?: boolean
  onClick?: () => void
}

export default function NavItem({ href, icon, label, dark, onClick }: NavItemProps) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(href + '/')

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-all',
        dark ? (
          isActive
            ? 'bg-white/15 text-white'
            : 'text-white/70 hover:text-white hover:bg-white/10'
        ) : (
          isActive
            ? 'bg-primary-50 text-primary-900'
            : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
        )
      )}
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}
