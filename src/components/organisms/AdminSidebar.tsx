'use client'

import { cn } from '@/lib/utils/cn'
import { useSidebar } from '@/context/SidebarContext'
import { useAuth } from '@/context/AuthContext'
import NavItem from '@/components/molecules/NavItem'
import { Avatar } from '@/components/atoms'
import { LayoutDashboard, Users, GitBranch, UserCheck, LogOut, X } from 'lucide-react'
import ButterflyIcon from '@/components/brand/ButterflyIcon'

const adminNav = [
  { href: '/admin/dashboard', icon: <LayoutDashboard className="h-5 w-5" />, label: 'Dashboard' },
  { href: '/admin/clinicians', icon: <Users className="h-5 w-5" />, label: 'Clinici' },
  { href: '/admin/matches', icon: <GitBranch className="h-5 w-5" />, label: 'Matching' },
  { href: '/admin/patients', icon: <UserCheck className="h-5 w-5" />, label: 'Pazienti' },
]

export default function AdminSidebar() {
  const { isOpen, close } = useSidebar()
  const { user, logout } = useAuth()

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={close} />}
      <aside className={cn(
        'fixed top-0 left-0 h-full w-[260px] glass-sidebar-dark border-r border-white/10 z-50 flex flex-col transition-transform duration-300',
        'lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ButterflyIcon className="w-8 h-8" color="#E8F4F4" />
            <span className="text-lg font-bold text-white font-lora">Tatto Admin</span>
          </div>
          <button onClick={close} className="lg:hidden p-1 text-white/70 hover:text-white"><X className="h-5 w-5" /></button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {adminNav.map(item => (
            <NavItem key={item.href} {...item} dark onClick={close} />
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Avatar src={user?.avatar} alt={user?.name || ''} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-white/60 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/60 hover:text-red-300 rounded-md hover:bg-white/10 transition-colors">
            <LogOut className="h-4 w-4" />
            Esci
          </button>
        </div>
      </aside>
    </>
  )
}
