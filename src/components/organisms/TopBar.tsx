'use client'

import { useSidebar } from '@/context/SidebarContext'
import { useAuth } from '@/context/AuthContext'
import { Avatar } from '@/components/atoms'
import { Menu, Bell } from 'lucide-react'

interface TopBarProps {
  title?: string
}

export default function TopBar({ title }: TopBarProps) {
  const { toggle } = useSidebar()
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 glass border-b border-white/20">
      <div className="flex items-center justify-between px-4 lg:px-8 h-16">
        <div className="flex items-center gap-4">
          <button onClick={toggle} className="lg:hidden p-2 text-neutral-500 hover:text-neutral-900 rounded-md hover:bg-neutral-50">
            <Menu className="h-5 w-5" />
          </button>
          {title && <h1 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h1>}
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 text-neutral-500 hover:text-neutral-900 rounded-md hover:bg-neutral-50">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-600 rounded-full" />
          </button>
          <Avatar src={user?.avatar} alt={user?.name || ''} size="sm" />
        </div>
      </div>
    </header>
  )
}
