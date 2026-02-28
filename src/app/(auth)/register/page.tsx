'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { Button, Input } from '@/components/atoms'
import { UserRole } from '@/types/auth'
import { User, Mail, Lock } from 'lucide-react'
import { registerSchema } from '@/lib/validation/schemas'
import { useFormValidation } from '@/lib/validation/useFormValidation'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<UserRole>('patient')
  const { register } = useAuth()
  const router = useRouter()
  const { errors, validate, clearFieldError } = useFormValidation(registerSchema)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = validate({ name, email, password, confirmPassword, role })
    if (!result.success) return
    register(name, email, password, role)
    router.push('/onboarding')
  }

  return (
    <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora text-center mb-2">Crea il tuo Account</h1>
      <p className="text-sm text-neutral-500 text-center mb-8">Inizia il tuo percorso con Tatto</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Nome completo"
          value={name}
          onChange={e => { setName(e.target.value); clearFieldError('name') }}
          placeholder="Mario Rossi"
          icon={<User className="h-4 w-4" />}
          error={errors.name}
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={e => { setEmail(e.target.value); clearFieldError('email') }}
          placeholder="nome@email.com"
          icon={<Mail className="h-4 w-4" />}
          error={errors.email}
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={e => { setPassword(e.target.value); clearFieldError('password') }}
          placeholder="Min. 8 caratteri"
          icon={<Lock className="h-4 w-4" />}
          error={errors.password}
        />
        <Input
          label="Conferma Password"
          type="password"
          value={confirmPassword}
          onChange={e => { setConfirmPassword(e.target.value); clearFieldError('confirmPassword') }}
          placeholder="Ripeti la password"
          icon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword}
        />

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">Registrati come</label>
          <div className="grid grid-cols-2 gap-2">
            {([
              { value: 'patient' as const, label: 'Paziente', desc: 'Cerco supporto psicologico' },
              { value: 'clinician' as const, label: 'Clinico', desc: 'Sono un professionista' },
            ]).map(r => (
              <button key={r.value} type="button" onClick={() => setRole(r.value)}
                className={`p-3 text-left rounded-md border transition-colors ${role === r.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-300 hover:border-primary-500'}`}>
                <span className={`block text-sm font-medium ${role === r.value ? 'text-primary-900' : 'text-neutral-900'}`}>{r.label}</span>
                <span className="block text-xs text-neutral-500 mt-0.5">{r.desc}</span>
              </button>
            ))}
          </div>
          {errors.role && <p className="text-sm text-error-600 mt-1">{errors.role}</p>}
        </div>

        <Button type="submit" fullWidth size="lg">Registrati</Button>
      </form>

      <p className="mt-6 text-sm text-neutral-500 text-center">
        Hai già un account? <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">Accedi</Link>
      </p>
    </div>
  )
}
