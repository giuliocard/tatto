'use client'

import AdminSidebar from '@/components/organisms/AdminSidebar'
import TopBar from '@/components/organisms/TopBar'
import { RouteGuard } from '@/components/guards'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard allowedRoles={['admin']}>
      <div className="min-h-screen bg-neutral-50">
        <AdminSidebar />
        <div className="lg:ml-[260px]">
          <TopBar />
          <main id="main-content" className="p-4 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </RouteGuard>
  )
}
