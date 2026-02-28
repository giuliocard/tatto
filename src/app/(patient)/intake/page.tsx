'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/atoms'
import { FormGroup } from '@/components/molecules'
import { Stepper } from '@/components/organisms'
import { Select } from '@/components/atoms'
import { intakeStep1Schema } from '@/lib/validation/schemas'
import { useFormValidation } from '@/lib/validation/useFormValidation'

const steps = [
  { label: 'Dati Personali' },
  { label: 'Condizione Clinica' },
  { label: 'Conferma' },
]

export default function IntakePage() {
  const [step, setStep] = useState(0)
  const router = useRouter()

  // Step 1 fields
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [fiscalCode, setFiscalCode] = useState('')
  const [phone, setPhone] = useState('')

  const { errors, validate, clearFieldError } = useFormValidation(intakeStep1Schema)

  const handleStep1Continue = () => {
    const result = validate({ firstName, lastName, birthDate, fiscalCode, phone })
    if (!result.success) return
    setStep(1)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Colloquio di Intake</h1>
      <p className="text-neutral-500 mb-8">Compila il modulo per procedere con il primo colloquio</p>

      <Stepper steps={steps} currentStep={step} className="mb-8" />

      <div className="glass-card rounded-lg border border-white/20 p-8">
        {step === 0 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Nome"
                placeholder="Mario"
                value={firstName}
                onChange={e => { setFirstName(e.target.value); clearFieldError('firstName') }}
                error={errors.firstName}
              />
              <Input
                label="Cognome"
                placeholder="Rossi"
                value={lastName}
                onChange={e => { setLastName(e.target.value); clearFieldError('lastName') }}
                error={errors.lastName}
              />
            </div>
            <Input
              label="Data di nascita"
              type="date"
              value={birthDate}
              onChange={e => { setBirthDate(e.target.value); clearFieldError('birthDate') }}
              error={errors.birthDate}
            />
            <Input
              label="Codice Fiscale"
              placeholder="RSSMRA85A01H501Z"
              value={fiscalCode}
              onChange={e => { setFiscalCode(e.target.value.toUpperCase()); clearFieldError('fiscalCode') }}
              error={errors.fiscalCode}
            />
            <Input
              label="Telefono"
              type="tel"
              placeholder="+39 333 1234567"
              value={phone}
              onChange={e => { setPhone(e.target.value); clearFieldError('phone') }}
              error={errors.phone}
            />
            <Button onClick={handleStep1Continue} fullWidth>Continua</Button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <Select
              label="Tipo di dispositivo"
              options={[
                { value: 'prosthesis-upper', label: 'Protesi arto superiore' },
                { value: 'prosthesis-lower', label: 'Protesi arto inferiore' },
                { value: 'cardiac-pacemaker', label: 'Pacemaker' },
                { value: 'cardiac-icd', label: 'ICD (Defibrillatore)' },
                { value: 'other', label: 'Altro' },
              ]}
              placeholder="Seleziona..."
            />
            <FormGroup label="Data dell'intervento/impianto">
              <Input type="date" />
            </FormGroup>
            <FormGroup label="Note aggiuntive">
              <textarea
                className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[100px] text-sm"
                placeholder="Descrivi brevemente la tua situazione..."
              />
            </FormGroup>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)} fullWidth>Indietro</Button>
              <Button onClick={() => setStep(2)} fullWidth>Continua</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="bg-primary-50 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-neutral-900 mb-2">Riepilogo</h3>
              <div className="space-y-2 text-sm text-neutral-500">
                <p>I tuoi dati personali e clinici verranno condivisi con il clinico assegnato per preparare il colloquio di intake.</p>
                <p className="font-medium text-neutral-900">Costo colloquio intake: &euro;60,00</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} fullWidth>Indietro</Button>
              <Button onClick={() => router.push('/intake/consent')} fullWidth>Procedi al Consenso</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
