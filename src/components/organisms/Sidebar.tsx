'use client'

import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { useSidebar } from '@/context/SidebarContext'
import { useAuth } from '@/context/AuthContext'
import NavItem from '@/components/molecules/NavItem'
import { Avatar } from '@/components/atoms'
import { LayoutDashboard, Calendar, MessageSquare, ImageIcon, CreditCard, Users, Clock, UserCircle, Settings, LogOut, X } from 'lucide-react'
import ButterflyIcon from '@/components/brand/ButterflyIcon'

const patientNav = [
  { href: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" />, label: 'Dashboard' },
  { href: '/calendar', icon: <Calendar className="h-5 w-5" />, label: 'Calendario' },
  { href: '/messages', icon: <MessageSquare className="h-5 w-5" />, label: 'Messaggi' },
  { href: '/image-studio', icon: <ImageIcon className="h-5 w-5" />, label: 'Image Studio' },
  { href: '/payments', icon: <CreditCard className="h-5 w-5" />, label: 'Pagamenti' },
]

const clinicianNav = [
  { href: '/clinician/dashboard', icon: <LayoutDashboard className="h-5 w-5" />, label: 'Dashboard' },
  { href: '/clinician/patients', icon: <Users className="h-5 w-5" />, label: 'Pazienti' },
  { href: '/clinician/availability', icon: <Clock className="h-5 w-5" />, label: 'Disponibilità' },
  { href: '/clinician/sessions', icon: <Calendar className="h-5 w-5" />, label: 'Sedute' },
  { href: '/clinician/profile', icon: <UserCircle className="h-5 w-5" />, label: 'Profilo' },
]

export default function Sidebar() {
  const { isOpen, close } = useSidebar()
  const { user, logout } = useAuth()
  const navItems = user?.role === 'clinician' ? clinicianNav : patientNav

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={close} />
      )}
      <aside className={cn(
        'fixed top-0 left-0 h-full w-[260px] glass-sidebar border-r border-white/20 z-50 flex flex-col transition-transform duration-300',
        'lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-300/20">
          <div className="flex items-center gap-2">
            <ButterflyIcon className="w-8 h-8" />
            <span className="text-lg font-bold text-primary-900 font-lora">Tatto</span>
          </div>
          <button onClick={close} aria-label="Chiudi menu" className="lg:hidden p-1 text-neutral-500 hover:text-neutral-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Menu principale" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <NavItem key={item.href} {...item} onClick={close} />
          ))}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-neutral-300/20">
          <div className="flex items-center gap-3 mb-3">
            <Avatar src={user?.avatar} alt={user?.name || ''} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-900 truncate">{user?.name}</p>
              <p className="text-xs text-neutral-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-neutral-500 hover:text-error-600 rounded-md hover:bg-error-50 transition-colors">
            <LogOut className="h-4 w-4" />
            Esci
          </button>
        </div>
      </aside>
    </>
  )
}
