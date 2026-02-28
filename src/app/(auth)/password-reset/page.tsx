'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button, Input } from '@/components/atoms'
import { SuccessState } from '@/components/states'
import { Mail, ArrowLeft } from 'lucide-react'
import { passwordResetSchema } from '@/lib/validation/schemas'
import { useFormValidation } from '@/lib/validation/useFormValidation'

export default function PasswordResetPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const { errors, validate, clearFieldError } = useFormValidation(passwordResetSchema)

  if (sent) {
    return (
      <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg">
        <SuccessState
          title="Email Inviata"
          message={`Abbiamo inviato le istruzioni per il reset della password a ${email}`}
          actionLabel="Torna al Login"
          onAction={() => window.location.href = '/login'}
        />
      </div>
    )
  }

  return (
    <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora text-center mb-2">Reset Password</h1>
      <p className="text-sm text-neutral-500 text-center mb-8">Inserisci la tua email per ricevere le istruzioni</p>

      <form onSubmit={e => { e.preventDefault(); const result = validate({ email }); if (result.success) setSent(true) }} className="space-y-5">
        <Input label="Email" type="email" value={email} onChange={e => { setEmail(e.target.value); clearFieldError('email') }} placeholder="nome@email.com" icon={<Mail className="h-4 w-4" />} error={errors.email} />
        <Button type="submit" fullWidth size="lg">Invia Istruzioni</Button>
      </form>

      <Link href="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-primary-600 hover:text-primary-700">
        <ArrowLeft className="h-4 w-4" />
        Torna al Login
      </Link>
    </div>
  )
}
