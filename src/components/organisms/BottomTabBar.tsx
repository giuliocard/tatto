'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils/cn'
import { LayoutDashboard, Calendar, MessageSquare, ImageIcon, CreditCard, Users, Clock, UserCircle } from 'lucide-react'

const patientTabs = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { href: '/calendar', icon: Calendar, label: 'Calendario' },
  { href: '/messages', icon: MessageSquare, label: 'Messaggi' },
  { href: '/image-studio', icon: ImageIcon, label: 'Studio' },
  { href: '/payments', icon: CreditCard, label: 'Pagamenti' },
]

const clinicianTabs = [
  { href: '/clinician/dashboard', icon: LayoutDashboard, label: 'Home' },
  { href: '/clinician/patients', icon: Users, label: 'Pazienti' },
  { href: '/clinician/availability', icon: Clock, label: 'Orari' },
  { href: '/clinician/sessions', icon: Calendar, label: 'Sedute' },
  { href: '/clinician/profile', icon: UserCircle, label: 'Profilo' },
]

export default function BottomTabBar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const tabs = user?.role === 'clinician' ? clinicianTabs : patientTabs

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-white/20 lg:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map(tab => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href + '/')
          const Icon = tab.icon
          return (
            <Link key={tab.href} href={tab.href} className="flex flex-col items-center gap-0.5 px-2 py-1">
              <Icon className={cn('h-5 w-5', isActive ? 'text-primary-600' : 'text-neutral-500')} />
              <span className={cn('text-[10px] font-medium', isActive ? 'text-primary-600' : 'text-neutral-500')}>{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
