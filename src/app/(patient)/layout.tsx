'use client'

import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Sidebar from '@/components/organisms/Sidebar'
import TopBar from '@/components/organisms/TopBar'
import BottomTabBar from '@/components/organisms/BottomTabBar'

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    } else if (user?.role !== 'patient') {
      router.push(user?.role === 'clinician' ? '/clinician/dashboard' : '/admin/dashboard')
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.role !== 'patient') return null

  return (
    <div className="min-h-screen bg-neutral-50">
      <Sidebar />
      <div className="lg:ml-[260px]">
        <TopBar />
        <main className="p-4 lg:p-8 pb-24 lg:pb-8">
          {children}
        </main>
      </div>
      <BottomTabBar />
    </div>
  )
}
