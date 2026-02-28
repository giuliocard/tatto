'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { UserRole } from '@/types/auth'
import Loading from '@/components/states/Loading'

interface RouteGuardProps {
  allowedRoles: UserRole[]
  children: React.ReactNode
}

const ROLE_DASHBOARDS: Record<UserRole, string> = {
  patient: '/dashboard',
  clinician: '/clinician/dashboard',
  admin: '/admin/dashboard',
}

export default function RouteGuard({ allowedRoles, children }: RouteGuardProps) {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    if (!isAuthenticated || !user) {
      router.push('/login')
      return
    }

    if (!allowedRoles.includes(user.role)) {
      router.push(ROLE_DASHBOARDS[user.role])
    }
  }, [loading, isAuthenticated, user, allowedRoles, router])

  if (loading) {
    return <Loading message="Verifica autenticazione..." />
  }

  if (!isAuthenticated || !user || !allowedRoles.includes(user.role)) {
    return <Loading message="Reindirizzamento..." />
  }

  return <>{children}</>
}
