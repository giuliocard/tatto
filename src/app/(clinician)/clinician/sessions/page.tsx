'use client'

import { useState } from 'react'
import { mockSessions } from '@/lib/mock-data/sessions'
import { getPatient } from '@/lib/mock-data/patients'
import { Avatar, Badge } from '@/components/atoms'
import { TabBar } from '@/components/molecules'
import { formatDate } from '@/lib/utils/format'

export default function ClinicianSessionsPage() {
  const [tab, setTab] = useState('upcoming')
  const sessions = mockSessions.filter(s => s.clinicianId === 'cl-001')
  const filtered = tab === 'upcoming' ? sessions.filter(s => s.status === 'scheduled') : sessions.filter(s => s.status === 'completed')

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Le Mie Sedute</h1>

      <TabBar
        tabs={[
          { id: 'upcoming', label: 'In Programma' },
          { id: 'completed', label: 'Completate' },
        ]}
        activeTab={tab}
        onChange={setTab}
        className="mb-6"
      />

      <div className="space-y-3">
        {filtered.map(session => {
          const patient = getPatient(session.patientId)
          return (
            <div key={session.id} className="glass-card rounded-lg border border-white/20 p-4">
              <div className="flex items-center gap-4">
                <Avatar src={patient?.avatar} alt={patient?.name || ''} size="md" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">{patient?.name}</p>
                  <p className="text-sm text-neutral-500">{formatDate(session.date)} alle {session.time} — {session.duration} min</p>
                  {session.notes && <p className="text-xs text-neutral-500 mt-1">{session.notes}</p>}
                </div>
                <Badge variant={session.type === 'intake' ? 'warning' : session.type === 'assessment' ? 'info' : 'default'}>
                  {session.type === 'intake' ? 'Intake' : session.type === 'assessment' ? 'Valutazione' : session.type === 'follow-up' ? 'Follow-up' : 'Regolare'}
                </Badge>
              </div>
            </div>
          )
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-neutral-500 text-center py-12">Nessuna seduta {tab === 'upcoming' ? 'programmata' : 'completata'}</p>
        )}
      </div>
    </div>
  )
}
