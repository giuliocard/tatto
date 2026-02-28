'use client'

import { useAuth } from '@/context/AuthContext'
import { UserRole } from '@/types/auth'

export function useRole() {
  const { user } = useAuth()
  const role = user?.role ?? null

  return {
    role,
    isPatient: role === 'patient',
    isClinician: role === 'clinician',
    isAdmin: role === 'admin',
    hasRole: (r: UserRole) => role === r,
  }
}
