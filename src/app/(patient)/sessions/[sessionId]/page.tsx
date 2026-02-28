'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/mock-data/sessions'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Card } from '@/components/molecules'
import { Avatar, Badge, Button } from '@/components/atoms'
import { ArrowLeft, Calendar, Clock, FileText } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'

export default function SessionDetailPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = use(params)
  const session = getSession(sessionId)
  const router = useRouter()

  if (!session) {
    return <div className="text-center py-20 text-neutral-500">Seduta non trovata</div>
  }

  const clinician = getClinician(session.clinicianId)
  const statusMap = {
    scheduled: { label: 'Programmata', variant: 'info' as const },
    completed: { label: 'Completata', variant: 'success' as const },
    cancelled: { label: 'Annullata', variant: 'error' as const },
  }
  const status = statusMap[session.status]

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Torna indietro
      </button>

      <Card glass padding="lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-neutral-900 font-lora">Dettaglio Seduta</h1>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-md">
            <Calendar className="h-5 w-5 text-primary-600" />
            <div>
              <p className="text-sm font-medium text-neutral-900">{formatDate(session.date)}</p>
              <p className="text-sm text-neutral-500">{session.time} — Durata {session.duration} min</p>
            </div>
          </div>

          {clinician && (
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-md">
              <Avatar src={clinician.avatar} alt={clinician.name} size="sm" />
              <div>
                <p className="text-sm font-medium text-neutral-900">{clinician.name}</p>
                <p className="text-sm text-neutral-500">{clinician.title}</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-md">
            <Clock className="h-5 w-5 text-primary-600" />
            <div>
              <p className="text-sm font-medium text-neutral-900">Tipo: {session.type === 'intake' ? 'Intake' : session.type === 'assessment' ? 'Valutazione' : session.type === 'follow-up' ? 'Follow-up' : 'Regolare'}</p>
            </div>
          </div>

          {session.notes && (
            <div className="p-4 bg-neutral-50 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-primary-600" />
                <p className="text-sm font-semibold text-neutral-900">Note</p>
              </div>
              <p className="text-sm text-neutral-500">{session.notes}</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <Button variant="outline" onClick={() => router.push('/messages')}>Messaggia il Clinico</Button>
          {session.status === 'scheduled' && <Button variant="danger">Annulla Seduta</Button>}
        </div>
      </Card>
    </div>
  )
}
