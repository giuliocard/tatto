export type UserRole = 'patient' | 'clinician' | 'admin'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string, role: UserRole) => void
  logout: () => void
  register: (name: string, email: string, password: string, role: UserRole) => void
}
