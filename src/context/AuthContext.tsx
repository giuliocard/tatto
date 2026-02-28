'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, UserRole } from '@/types/auth'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string, role: UserRole) => void
  logout: () => void
  register: (name: string, email: string, password: string, role: UserRole) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MOCK_USERS: Record<UserRole, User> = {
  patient: { id: 'pt-001', email: 'laura.moretti@email.com', name: 'Laura Moretti', role: 'patient', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
  clinician: { id: 'cl-001', email: 'giulia.bianchi@email.com', name: 'Dr.ssa Giulia Bianchi', role: 'clinician', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face' },
  admin: { id: 'admin-001', email: 'admin@tatto.health', name: 'Admin Tatto', role: 'admin' },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tatto-auth')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      if (user) localStorage.setItem('tatto-auth', JSON.stringify(user))
      else localStorage.removeItem('tatto-auth')
    }
  }, [user, mounted])

  const login = (_email: string, _password: string, role: UserRole) => {
    setUser(MOCK_USERS[role])
  }

  const logout = () => {
    setUser(null)
  }

  const register = (name: string, email: string, _password: string, role: UserRole) => {
    setUser({ ...MOCK_USERS[role], name, email })
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading: !mounted, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
