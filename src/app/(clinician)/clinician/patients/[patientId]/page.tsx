'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { getPatient } from '@/lib/mock-data/patients'
import { getSessions } from '@/lib/mock-data/sessions'
import { Card } from '@/components/molecules'
import { Avatar, Badge, Button } from '@/components/atoms'
import { ArrowLeft, Calendar, User, Activity } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'

export default function PatientDetailPage({ params }: { params: Promise<{ patientId: string }> }) {
  const { patientId } = use(params)
  const patient = getPatient(patientId)
  const router = useRouter()

  if (!patient) return <div className="text-center py-20 text-neutral-500">Paziente non trovato</div>

  const sessions = getSessions(patient.id)

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Torna ai pazienti
      </button>

      <Card glass padding="lg">
        <div className="flex items-start gap-4 mb-6">
          <Avatar src={patient.avatar} alt={patient.name} size="xl" />
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 font-lora">{patient.name}</h1>
            <p className="text-sm text-neutral-500">{patient.email}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant={patient.status === 'active' ? 'success' : 'warning'}>{patient.status === 'active' ? 'Attivo' : 'In attesa'}</Badge>
              <Badge variant="info">{patient.deviceType === 'prosthesis' ? 'Protesi' : 'Cardiaco'}</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Condizione', value: patient.condition, icon: Activity },
            { label: 'Data Nascita', value: formatDate(patient.dateOfBirth), icon: User },
            { label: 'Sedute', value: sessions.length, icon: Calendar },
            { label: 'Triage', value: patient.triageCompleted ? 'Completato' : 'Pendente', icon: Activity },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="p-3 bg-neutral-50 rounded-md text-center">
              <Icon className="h-4 w-4 text-primary-600 mx-auto mb-1" />
              <p className="text-xs text-neutral-500">{label}</p>
              <p className="text-sm font-medium text-neutral-900">{String(value)}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-3">Sedute</h2>
        <div className="space-y-2">
          {sessions.map(s => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-md bg-neutral-50/50">
              <Calendar className="h-4 w-4 text-primary-600 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-900">{s.type} — {formatDate(s.date)} {s.time}</p>
                {s.notes && <p className="text-xs text-neutral-500">{s.notes}</p>}
              </div>
              <Badge variant={s.status === 'completed' ? 'success' : 'info'}>{s.status === 'completed' ? 'Completata' : 'Programmata'}</Badge>
            </div>
          ))}
          {sessions.length === 0 && <p className="text-sm text-neutral-500 text-center py-4">Nessuna seduta registrata</p>}
        </div>
      </Card>
    </div>
  )
}
