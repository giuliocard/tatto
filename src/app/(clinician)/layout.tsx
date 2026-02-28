'use client'

import Sidebar from '@/components/organisms/Sidebar'
import TopBar from '@/components/organisms/TopBar'
import BottomTabBar from '@/components/organisms/BottomTabBar'
import { RouteGuard } from '@/components/guards'

export default function ClinicianLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard allowedRoles={['clinician']}>
      <div className="min-h-screen bg-neutral-50">
        <Sidebar />
        <div className="lg:ml-[260px]">
          <TopBar />
          <main id="main-content" className="p-4 lg:p-8 pb-24 lg:pb-8">
            {children}
          </main>
        </div>
        <BottomTabBar />
      </div>
    </RouteGuard>
  )
}
