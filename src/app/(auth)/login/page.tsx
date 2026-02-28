'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { Button, Input } from '@/components/atoms'
import { UserRole } from '@/types/auth'
import { Mail, Lock } from 'lucide-react'
import Loading from '@/components/states/Loading'
import { loginSchema } from '@/lib/validation/schemas'
import { useFormValidation } from '@/lib/validation/useFormValidation'

const ROLE_DASHBOARDS: Record<UserRole, string> = {
  patient: '/dashboard',
  clinician: '/clinician/dashboard',
  admin: '/admin/dashboard',
}

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('patient')
  const { user, isAuthenticated, loading, login } = useAuth()
  const router = useRouter()
  const { errors, validate, clearFieldError } = useFormValidation(loginSchema)

  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      router.push(ROLE_DASHBOARDS[user.role])
    }
  }, [loading, isAuthenticated, user, router])

  if (loading) {
    return <Loading message="Verifica autenticazione..." />
  }

  if (isAuthenticated && user) {
    return <Loading message="Reindirizzamento..." />
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = validate({ email, password })
    if (!result.success) return
    login(email, password, role)
    router.push(ROLE_DASHBOARDS[role])
  }

  return (
    <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora text-center mb-2">Bentornato</h1>
      <p className="text-sm text-neutral-500 text-center mb-8">Accedi al tuo account Tatto</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input label="Email" type="email" value={email} onChange={e => { setEmail(e.target.value); clearFieldError('email') }} placeholder="nome@email.com" icon={<Mail className="h-4 w-4" />} error={errors.email} />
        <Input label="Password" type="password" value={password} onChange={e => { setPassword(e.target.value); clearFieldError('password') }} placeholder="••••••••" icon={<Lock className="h-4 w-4" />} error={errors.password} />

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">Accedi come</label>
          <div className="grid grid-cols-3 gap-2">
            {([
              { value: 'patient' as const, label: 'Paziente' },
              { value: 'clinician' as const, label: 'Clinico' },
              { value: 'admin' as const, label: 'Admin' },
            ]).map(r => (
              <button key={r.value} type="button" onClick={() => setRole(r.value)}
                className={`px-3 py-2 text-sm font-medium rounded-md border transition-colors ${role === r.value ? 'border-primary-600 bg-primary-50 text-primary-900' : 'border-neutral-300 text-neutral-500 hover:border-primary-500'}`}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" fullWidth size="lg">Accedi</Button>
      </form>

      <div className="mt-6 text-center space-y-2">
        <Link href="/password-reset" className="text-sm text-primary-600 hover:text-primary-700">Password dimenticata?</Link>
        <p className="text-sm text-neutral-500">Non hai un account? <Link href="/register" className="text-primary-600 hover:text-primary-700 font-medium">Registrati</Link></p>
      </div>
    </div>
  )
}
