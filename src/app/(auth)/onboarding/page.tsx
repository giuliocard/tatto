'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Button, Input, Select, Toggle } from '@/components/atoms'
import { FormGroup } from '@/components/molecules'
import { Stepper } from '@/components/organisms'
import { Heart, Shield, Brain, User, Stethoscope, CheckCircle } from 'lucide-react'

const steps = [
  { label: 'Ruolo' },
  { label: 'Profilo' },
  { label: 'Completamento' },
]

type Role = 'patient' | 'clinician'

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const { user } = useAuth()
  const router = useRouter()

  // Step 1: role
  const [selectedRole, setSelectedRole] = useState<Role>(
    (user?.role === 'clinician' ? 'clinician' : 'patient')
  )

  // Step 2: patient fields
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [phone, setPhone] = useState('')
  const [deviceType, setDeviceType] = useState('')
  const [emergencyContact, setEmergencyContact] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)

  // Step 2: clinician fields
  const [specialization, setSpecialization] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')
  const [location, setLocation] = useState('')
  const [bio, setBio] = useState('')
  const [modality, setModality] = useState('')
  const [onlineAvailable, setOnlineAvailable] = useState(true)

  const handleComplete = () => {
    if (selectedRole === 'patient') router.push('/triage')
    else router.push('/clinician/dashboard')
  }

  const isStep2Valid = () => {
    if (selectedRole === 'patient') {
      return dateOfBirth && phone && deviceType && acceptTerms
    }
    return specialization && licenseNumber && location
  }

  return (
    <div className="glass-card rounded-xl border border-white/20 p-8 shadow-lg max-w-lg w-full">
      <Stepper steps={steps} currentStep={step} className="mb-8" />

      {/* Step 1: Role Selection */}
      {step === 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-neutral-900 font-lora">Benvenuto su Tatto</h2>
            <p className="text-neutral-500 mt-1">Seleziona il tuo ruolo per personalizzare la tua esperienza</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedRole('patient')}
              className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
                selectedRole === 'patient'
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-300 hover:border-primary-400 hover:bg-neutral-50'
              }`}
            >
              <div className={`p-4 rounded-full ${selectedRole === 'patient' ? 'bg-primary-100' : 'bg-neutral-100'}`}>
                <User className={`h-8 w-8 ${selectedRole === 'patient' ? 'text-primary-600' : 'text-neutral-500'}`} />
              </div>
              <div className="text-center">
                <p className={`text-base font-semibold ${selectedRole === 'patient' ? 'text-primary-900' : 'text-neutral-900'}`}>Paziente</p>
                <p className="text-xs text-neutral-500 mt-1">Cerco supporto psicologico per il mio percorso</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedRole('clinician')}
              className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
                selectedRole === 'clinician'
                  ? 'border-primary-600 bg-primary-50 shadow-md'
                  : 'border-neutral-300 hover:border-primary-400 hover:bg-neutral-50'
              }`}
            >
              <div className={`p-4 rounded-full ${selectedRole === 'clinician' ? 'bg-primary-100' : 'bg-neutral-100'}`}>
                <Stethoscope className={`h-8 w-8 ${selectedRole === 'clinician' ? 'text-primary-600' : 'text-neutral-500'}`} />
              </div>
              <div className="text-center">
                <p className={`text-base font-semibold ${selectedRole === 'clinician' ? 'text-primary-900' : 'text-neutral-900'}`}>Clinico</p>
                <p className="text-xs text-neutral-500 mt-1">Sono un professionista della salute mentale</p>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 py-2">
            {[
              { icon: Heart, label: 'Supporto dedicato', color: 'text-warm-600' },
              { icon: Shield, label: 'Privacy garantita', color: 'text-primary-600' },
              { icon: Brain, label: 'AI-Powered', color: 'text-info-600' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="p-3 bg-neutral-50 rounded-lg"><Icon className={`h-5 w-5 ${color}`} /></div>
                <span className="text-xs text-neutral-500 text-center">{label}</span>
              </div>
            ))}
          </div>

          <Button onClick={() => setStep(1)} fullWidth>Continua</Button>
        </div>
      )}

      {/* Step 2: Profile Info (Patient) */}
      {step === 1 && selectedRole === 'patient' && (
        <div className="space-y-5">
          <div className="text-center mb-2">
            <h2 className="text-2xl font-bold text-neutral-900 font-lora">Il Tuo Profilo</h2>
            <p className="text-neutral-500 mt-1">Completa le informazioni di base per il tuo percorso</p>
          </div>

          <Input
            label="Data di nascita"
            type="date"
            value={dateOfBirth}
            onChange={e => setDateOfBirth(e.target.value)}
          />

          <Input
            label="Telefono"
            type="tel"
            placeholder="+39 333 1234567"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />

          <Select
            label="Tipo di dispositivo / condizione"
            options={[
              { value: 'prosthesis-upper', label: 'Protesi arto superiore' },
              { value: 'prosthesis-lower', label: 'Protesi arto inferiore' },
              { value: 'cardiac-pacemaker', label: 'Pacemaker' },
              { value: 'cardiac-icd', label: 'ICD (Defibrillatore)' },
              { value: 'other', label: 'Altro' },
            ]}
            placeholder="Seleziona..."
            value={deviceType}
            onChange={e => setDeviceType(e.target.value)}
          />

          <Input
            label="Contatto di emergenza"
            placeholder="Nome e numero di telefono"
            value={emergencyContact}
            onChange={e => setEmergencyContact(e.target.value)}
          />

          <Toggle
            enabled={acceptTerms}
            onChange={setAcceptTerms}
            label="Accetto i termini e le condizioni di utilizzo"
          />

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(0)} fullWidth>Indietro</Button>
            <Button onClick={() => setStep(2)} fullWidth disabled={!isStep2Valid()}>Continua</Button>
          </div>
        </div>
      )}

      {/* Step 2: Profile Info (Clinician) */}
      {step === 1 && selectedRole === 'clinician' && (
        <div className="space-y-5">
          <div className="text-center mb-2">
            <h2 className="text-2xl font-bold text-neutral-900 font-lora">Profilo Professionale</h2>
            <p className="text-neutral-500 mt-1">Completa il tuo profilo per entrare nella rete Tatto</p>
          </div>

          <Select
            label="Specializzazione"
            options={[
              { value: 'psychotherapy', label: 'Psicoterapia' },
              { value: 'clinical-psychology', label: 'Psicologia Clinica' },
              { value: 'neuropsychology', label: 'Neuropsicologia' },
              { value: 'psychiatry', label: 'Psichiatria' },
              { value: 'rehabilitation', label: 'Psicologia della Riabilitazione' },
            ]}
            placeholder="Seleziona specializzazione..."
            value={specialization}
            onChange={e => setSpecialization(e.target.value)}
          />

          <Input
            label="Numero di iscrizione all'Albo"
            placeholder="Es. 12345"
            value={licenseNumber}
            onChange={e => setLicenseNumber(e.target.value)}
          />

          <Input
            label="Sede principale"
            placeholder="Es. Milano"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />

          <Select
            label="Modalità di erogazione"
            options={[
              { value: 'in-person', label: 'Solo in presenza' },
              { value: 'remote', label: 'Solo remoto' },
              { value: 'both', label: 'In presenza e remoto' },
            ]}
            placeholder="Seleziona modalità..."
            value={modality}
            onChange={e => setModality(e.target.value)}
          />

          <FormGroup label="Bio professionale">
            <textarea
              className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[80px]"
              placeholder="Descrivi brevemente la tua esperienza e il tuo approccio..."
              value={bio}
              onChange={e => setBio(e.target.value)}
            />
          </FormGroup>

          <Toggle
            enabled={onlineAvailable}
            onChange={setOnlineAvailable}
            label="Disponibile per nuovi pazienti"
          />

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(0)} fullWidth>Indietro</Button>
            <Button onClick={() => setStep(2)} fullWidth disabled={!isStep2Valid()}>Continua</Button>
          </div>
        </div>
      )}

      {/* Step 3: Welcome + Redirect */}
      {step === 2 && (
        <div className="text-center space-y-5">
          <div className="inline-flex p-5 bg-success-50 rounded-full">
            <CheckCircle className="h-12 w-12 text-success-600" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-neutral-900 font-lora">Tutto Pronto!</h2>
            <p className="text-neutral-500 mt-2">
              {selectedRole === 'patient'
                ? 'Il tuo profilo è stato configurato. Il prossimo passo è compilare il questionario di triage PBP-Q per valutare il tuo profilo.'
                : 'Il tuo profilo professionale è stato configurato. Verrai reindirizzato alla tua dashboard dove potrai completare il profilo e gestire i tuoi pazienti.'
              }
            </p>
          </div>

          <div className="bg-primary-50 rounded-lg p-4 text-left">
            <h3 className="text-sm font-semibold text-neutral-900 mb-2">Prossimi passi</h3>
            <ul className="space-y-2">
              {selectedRole === 'patient' ? (
                <>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                    Compila il questionario PBP-Q di triage
                  </li>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                    Ricevi l&apos;abbinamento con il clinico adatto
                  </li>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
                    Prenota il colloquio di intake
                  </li>
                </>
              ) : (
                <>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                    Completa il tuo profilo con bio e disponibilità
                  </li>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                    Attendi la verifica da parte del team Tatto
                  </li>
                  <li className="flex items-start gap-2 text-sm text-neutral-600">
                    <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
                    Inizia a ricevere richieste di matching
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(1)} fullWidth>Indietro</Button>
            <Button onClick={handleComplete} fullWidth>
              {selectedRole === 'patient' ? 'Inizia il Triage' : 'Vai alla Dashboard'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
