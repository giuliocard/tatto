'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/atoms'
import { ConsentCard } from '@/components/molecules'
import { StripeWrapper, PaymentForm } from '@/components/features/payments'
import { CheckCircle } from 'lucide-react'

export default function ConsentPage() {
  const [consents, setConsents] = useState({ privacy: false, treatment: false, data: false })
  const [paid, setPaid] = useState(false)
  const router = useRouter()
  const allConsented = consents.privacy && consents.treatment && consents.data

  if (paid) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="inline-flex p-4 bg-success-50 rounded-full mb-6">
          <CheckCircle className="h-12 w-12 text-success-600" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Prenotazione Confermata</h1>
        <p className="text-neutral-500 mb-8">Il tuo colloquio di intake è stato prenotato con successo. Riceverai una conferma via email.</p>
        <Button onClick={() => router.push('/dashboard')}>Vai alla Dashboard</Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Consenso e Pagamento</h1>
      <p className="text-neutral-500 mb-8">Leggi e accetta i consensi, poi procedi con il pagamento</p>

      <div className="space-y-4 mb-8">
        <ConsentCard
          title="Informativa Privacy"
          description="Autorizzo il trattamento dei miei dati personali ai sensi del GDPR (Reg. UE 2016/679) per le finalità connesse al servizio di supporto psicologico offerto dalla piattaforma Tatto."
          checked={consents.privacy}
          onChange={v => setConsents(prev => ({ ...prev, privacy: v }))}
          required
        />
        <ConsentCard
          title="Consenso al Trattamento"
          description="Accetto di partecipare al percorso di supporto psicologico e di condividere le informazioni cliniche necessarie con il professionista assegnato."
          checked={consents.treatment}
          onChange={v => setConsents(prev => ({ ...prev, treatment: v }))}
          required
        />
        <ConsentCard
          title="Condivisione Dati Clinici"
          description="Autorizzo la condivisione dei risultati del questionario PBP-Q e delle valutazioni con il team clinico per finalità di matching e monitoraggio."
          checked={consents.data}
          onChange={v => setConsents(prev => ({ ...prev, data: v }))}
          required
        />
      </div>

      {allConsented && (
        <div className="glass-card rounded-lg border border-white/20 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Pagamento</h2>
          <StripeWrapper>
            <PaymentForm amount={60} onSuccess={() => setPaid(true)} />
          </StripeWrapper>
        </div>
      )}
    </div>
  )
}
