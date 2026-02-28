'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/atoms'
import { Stepper } from '@/components/organisms'
import { Heart, Shield, Brain } from 'lucide-react'

const steps = [
  { label: 'Benvenuto' },
  { label: 'Informazioni' },
  { label: 'Completa' },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const { user } = useAuth()
  const router = useRouter()

  const handleComplete = () => {
    if (user?.role === 'patient') router.push('/triage')
    else if (user?.role === 'clinician') router.push('/clinician/dashboard')
    else router.push('/admin/dashboard')
  }

  return (
    <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg max-w-lg w-full">
      <Stepper steps={steps} currentStep={step} className="mb-8" />

      {step === 0 && (
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-neutral-900 font-lora">Benvenuto su Tatto</h2>
          <p className="text-neutral-500">La piattaforma clinica per il monitoraggio psicologico integrato dei pazienti con protesi e device cardiaci.</p>
          <div className="grid grid-cols-3 gap-4 py-6">
            {[
              { icon: Heart, label: 'Supporto dedicato', color: 'text-warm-600' },
              { icon: Shield, label: 'Privacy garantita', color: 'text-primary-600' },
              { icon: Brain, label: 'AI-Powered', color: 'text-info-600' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="p-3 bg-neutral-50 rounded-lg"><Icon className={`h-6 w-6 ${color}`} /></div>
                <span className="text-xs text-neutral-500 text-center">{label}</span>
              </div>
            ))}
          </div>
          <Button onClick={() => setStep(1)} fullWidth>Continua</Button>
        </div>
      )}

      {step === 1 && (
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-neutral-900 font-lora">Come Funziona</h2>
          <div className="space-y-4 text-left py-4">
            {[
              { num: '1', title: 'Questionario PBP-Q', desc: 'Compila il questionario validato scientificamente per valutare il tuo profilo' },
              { num: '2', title: 'Matching Clinico', desc: 'Ti abbiniamo al professionista più adatto alle tue esigenze' },
              { num: '3', title: 'Percorso Personalizzato', desc: 'Inizia il percorso di supporto psicologico su misura per te' },
            ].map(item => (
              <div key={item.num} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold shrink-0">{item.num}</div>
                <div>
                  <p className="text-sm font-medium text-neutral-900">{item.title}</p>
                  <p className="text-sm text-neutral-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(0)} fullWidth>Indietro</Button>
            <Button onClick={() => setStep(2)} fullWidth>Continua</Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-neutral-900 font-lora">Tutto Pronto!</h2>
          <p className="text-neutral-500">Il tuo account è stato configurato con successo. Sei pronto per iniziare il tuo percorso.</p>
          <div className="py-6">
            <div className="inline-flex p-4 bg-success-50 rounded-full">
              <Shield className="h-10 w-10 text-success-600" />
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)} fullWidth>Indietro</Button>
            <Button onClick={handleComplete} fullWidth>Inizia Ora</Button>
          </div>
        </div>
      )}
    </div>
  )
}
