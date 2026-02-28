'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Card, FormGroup } from '@/components/molecules'
import { Avatar, Button, Input, Select, Badge, Toggle } from '@/components/atoms'
import { Save, Camera, CheckCircle, MapPin, Globe, Phone, Mail, Award, Languages, Euro, Clock } from 'lucide-react'
import { getClinician } from '@/lib/mock-data/clinicians'

export default function ClinicianProfilePage() {
  const { user } = useAuth()
  const clinicianData = getClinician(user?.id || 'cl-001')
  const [saved, setSaved] = useState(false)

  // Form state initialized from mock data
  const [firstName, setFirstName] = useState(clinicianData?.name.split(' ').slice(1, -1).join(' ') || 'Giulia')
  const [lastName, setLastName] = useState(clinicianData?.name.split(' ').pop() || 'Bianchi')
  const [email, setEmail] = useState(user?.email || 'giulia.bianchi@email.com')
  const [phone, setPhone] = useState('+39 02 1234567')
  const [specialization, setSpecialization] = useState(clinicianData?.specialization || 'Psicoterapia Psicoanalitica')
  const [title, setTitle] = useState(clinicianData?.title || 'Psicoterapeuta Psicoanalitica')
  const [location, setLocation] = useState(clinicianData?.location || 'Milano')
  const [bio, setBio] = useState(clinicianData?.bio || '')
  const [modality, setModality] = useState('both')
  const [pricePerSession, setPricePerSession] = useState(String(clinicianData?.pricePerSession || 80))
  const [approach, setApproach] = useState(clinicianData?.approach || 'Focus Corporeo-Identitario')
  const [availability, setAvailability] = useState(clinicianData?.availability || 'Lun-Mer, 9:00-18:00')
  const [languages, setLanguages] = useState((clinicianData?.languages || ['Italiano']).join(', '))

  // Toggles
  const [acceptNewPatients, setAcceptNewPatients] = useState(true)
  const [onlineSessionsEnabled, setOnlineSessionsEnabled] = useState(true)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [profilePublic, setProfilePublic] = useState(true)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 font-lora">Il Mio Profilo</h1>
          <p className="text-neutral-500 mt-1">Gestisci le informazioni del tuo profilo professionale</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-success-50 text-success-600 rounded-md text-sm font-medium animate-in">
            <CheckCircle className="h-4 w-4" />
            Salvato!
          </div>
        )}
      </div>

      {/* Avatar + Header */}
      <Card glass padding="lg" className="mb-6">
        <div className="flex items-center gap-6">
          <div className="relative shrink-0">
            <Avatar src={user?.avatar || clinicianData?.avatar} alt={user?.name || ''} size="xl" />
            <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors shadow-md">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-neutral-900 font-lora">{user?.name || clinicianData?.name}</h2>
            <p className="text-sm text-primary-600">{title}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="success">Verificato</Badge>
              <Badge variant="info">Pro</Badge>
              {acceptNewPatients && <Badge variant="warning">Accetta Pazienti</Badge>}
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm text-neutral-500">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{location}</span>
              <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" />{clinicianData?.rating} ({clinicianData?.reviewCount} recensioni)</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Personal Info */}
      <Card glass padding="lg" className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 font-lora mb-5 flex items-center gap-2">
          <Mail className="h-5 w-5 text-primary-600" />
          Informazioni Personali
        </h3>
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Nome" value={firstName} onChange={e => setFirstName(e.target.value)} />
            <Input label="Cognome" value={lastName} onChange={e => setLastName(e.target.value)} />
          </div>
          <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} icon={<Mail className="h-4 w-4" />} />
          <Input label="Telefono" type="tel" value={phone} onChange={e => setPhone(e.target.value)} icon={<Phone className="h-4 w-4" />} />
        </div>
      </Card>

      {/* Professional Info */}
      <Card glass padding="lg" className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 font-lora mb-5 flex items-center gap-2">
          <Award className="h-5 w-5 text-primary-600" />
          Informazioni Professionali
        </h3>
        <div className="space-y-5">
          <Input label="Titolo Professionale" value={title} onChange={e => setTitle(e.target.value)} placeholder="Es. Psicoterapeuta Psicoanalitica" />

          <Select
            label="Specializzazione"
            value={specialization}
            onChange={e => setSpecialization(e.target.value)}
            options={[
              { value: 'Psicoterapia Psicoanalitica', label: 'Psicoterapia Psicoanalitica' },
              { value: 'Psicologia Clinica', label: 'Psicologia Clinica' },
              { value: 'Neuropsicologia Clinica', label: 'Neuropsicologia Clinica' },
              { value: 'Psichiatria di Consultazione', label: 'Psichiatria di Consultazione' },
              { value: 'Psicologia della Riabilitazione', label: 'Psicologia della Riabilitazione' },
              { value: 'Psicoterapia Cognitivo-Comportamentale', label: 'Psicoterapia Cognitivo-Comportamentale' },
            ]}
          />

          <Input label="Approccio Terapeutico" value={approach} onChange={e => setApproach(e.target.value)} placeholder="Es. Focus Corporeo-Identitario" />

          <FormGroup label="Bio professionale">
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[120px]"
              placeholder="Descrivi la tua esperienza, il tuo approccio terapeutico e le aree di competenza..."
            />
          </FormGroup>

          <Input
            label="Lingue parlate"
            value={languages}
            onChange={e => setLanguages(e.target.value)}
            placeholder="Es. Italiano, Inglese"
            icon={<Languages className="h-4 w-4" />}
          />
        </div>
      </Card>

      {/* Location & Modality */}
      <Card glass padding="lg" className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 font-lora mb-5 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary-600" />
          Sede e Modalità
        </h3>
        <div className="space-y-5">
          <Input label="Sede principale" value={location} onChange={e => setLocation(e.target.value)} icon={<MapPin className="h-4 w-4" />} placeholder="Es. Milano" />

          <Select
            label="Modalità di erogazione"
            value={modality}
            onChange={e => setModality(e.target.value)}
            options={[
              { value: 'in-person', label: 'Solo in presenza' },
              { value: 'remote', label: 'Solo remoto' },
              { value: 'both', label: 'In presenza e remoto' },
            ]}
          />

          <Input
            label="Disponibilità"
            value={availability}
            onChange={e => setAvailability(e.target.value)}
            icon={<Clock className="h-4 w-4" />}
            placeholder="Es. Lun-Mer, 9:00-18:00"
          />
        </div>
      </Card>

      {/* Pricing */}
      <Card glass padding="lg" className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 font-lora mb-5 flex items-center gap-2">
          <Euro className="h-5 w-5 text-primary-600" />
          Tariffe
        </h3>
        <div className="space-y-5">
          <Input
            label="Prezzo per seduta (EUR)"
            type="number"
            value={pricePerSession}
            onChange={e => setPricePerSession(e.target.value)}
            icon={<Euro className="h-4 w-4" />}
          />
          <div className="bg-info-50 rounded-lg p-4">
            <p className="text-sm text-info-600">
              <Globe className="h-4 w-4 inline mr-1.5" />
              Tatto applica una commissione del 12% sul prezzo per seduta. Il paziente vedra il prezzo finale di EUR {pricePerSession || '0'},00.
            </p>
          </div>
        </div>
      </Card>

      {/* Settings / Toggles */}
      <Card glass padding="lg" className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 font-lora mb-5">Impostazioni</h3>
        <div className="space-y-5">
          <Toggle
            enabled={acceptNewPatients}
            onChange={setAcceptNewPatients}
            label="Accetta nuovi pazienti"
          />
          <Toggle
            enabled={onlineSessionsEnabled}
            onChange={setOnlineSessionsEnabled}
            label="Sedute online abilitate"
          />
          <Toggle
            enabled={notificationsEnabled}
            onChange={setNotificationsEnabled}
            label="Notifiche via email"
          />
          <Toggle
            enabled={profilePublic}
            onChange={setProfilePublic}
            label="Profilo visibile ai pazienti"
          />
        </div>
      </Card>

      {/* Save Button */}
      <div className="sticky bottom-4 z-10">
        <Card glass padding="sm" className="flex items-center justify-between">
          <p className="text-sm text-neutral-500 hidden sm:block">Assicurati di salvare le modifiche prima di uscire</p>
          <Button onClick={handleSave} className="sm:w-auto w-full">
            <Save className="h-4 w-4 mr-2" />
            {saved ? 'Profilo Salvato!' : 'Salva Modifiche'}
          </Button>
        </Card>
      </div>
    </div>
  )
}
