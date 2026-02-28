'use client'

import { useState } from 'react'
import { getMatchRequests } from '@/lib/mock-data/admin-kpi'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Card } from '@/components/molecules'
import { Badge, Button, Avatar } from '@/components/atoms'
import { TabBar } from '@/components/molecules'
import { GitBranch, ArrowRight } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'

export default function AdminMatchesPage() {
  const [tab, setTab] = useState('all')
  const matches = getMatchRequests(tab)

  const statusMap = {
    pending: { label: 'In attesa', variant: 'warning' as const },
    matched: { label: 'Abbinato', variant: 'success' as const },
    rejected: { label: 'Rifiutato', variant: 'error' as const },
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
          <GitBranch className="h-6 w-6 text-primary-600" />
          Matching Clinico
        </h1>
        <p className="text-neutral-500 mt-1">Gestisci le richieste di abbinamento paziente-clinico</p>
      </div>

      <TabBar
        tabs={[
          { id: 'all', label: 'Tutti' },
          { id: 'pending', label: 'In Attesa' },
          { id: 'matched', label: 'Abbinati' },
        ]}
        activeTab={tab}
        onChange={setTab}
        className="mb-6"
      />

      <div className="space-y-4">
        {matches.map(match => {
          const status = statusMap[match.status]
          return (
            <Card key={match.id} glass>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-neutral-900">{match.patientName}</h3>
                  <p className="text-sm text-neutral-500">{match.condition} — Richiesta il {formatDate(match.requestDate)}</p>
                </div>
                <Badge variant={status.variant}>{status.label}</Badge>
              </div>

              <div>
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Clinici Suggeriti</p>
                <div className="flex flex-wrap gap-2">
                  {match.suggestedClinicians.map(cId => {
                    const clinician = getClinician(cId)
                    if (!clinician) return null
                    return (
                      <div key={cId} className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 rounded-md">
                        <Avatar src={clinician.avatar} alt={clinician.name} size="sm" />
                        <span className="text-sm text-neutral-900">{clinician.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {match.status === 'pending' && (
                <div className="mt-4 flex gap-2">
                  <Button size="sm">Conferma Matching</Button>
                  <Button size="sm" variant="outline">Suggerisci Altro</Button>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
