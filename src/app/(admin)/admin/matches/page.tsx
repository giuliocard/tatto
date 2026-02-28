'use client'

import { useState } from 'react'
import { getMatchRequests } from '@/lib/mock-data/admin-kpi'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Card } from '@/components/molecules'
import { Badge, Button, Avatar } from '@/components/atoms'
import { TabBar } from '@/components/molecules'
import { DataTable } from '@/components/organisms'
import { GitBranch, LayoutGrid, Table2, CheckCircle, XCircle } from 'lucide-react'
import { formatDate } from '@/lib/utils/format'
import type { MatchRequest } from '@/types/admin'

type MatchStatus = MatchRequest['status']

export default function AdminMatchesPage() {
  const [tab, setTab] = useState('all')
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('table')
  const [localStatuses, setLocalStatuses] = useState<Record<string, MatchStatus>>({})

  const rawMatches = getMatchRequests(tab)
  const matches = rawMatches.map(m => ({
    ...m,
    status: localStatuses[m.id] || m.status,
  }))

  const statusMap: Record<MatchStatus, { label: string; variant: 'warning' | 'success' | 'error' }> = {
    pending: { label: 'In attesa', variant: 'warning' },
    matched: { label: 'Abbinato', variant: 'success' },
    rejected: { label: 'Rifiutato', variant: 'error' },
  }

  const handleApprove = (id: string) => {
    setLocalStatuses(prev => ({ ...prev, [id]: 'matched' }))
  }

  const handleReject = (id: string) => {
    setLocalStatuses(prev => ({ ...prev, [id]: 'rejected' }))
  }

  const columns = [
    {
      key: 'patientName',
      header: 'Paziente',
      render: (m: MatchRequest & { status: MatchStatus }) => (
        <div>
          <p className="font-medium text-neutral-900">{m.patientName}</p>
          <p className="text-xs text-neutral-500">{m.condition}</p>
        </div>
      ),
    },
    {
      key: 'suggestedClinicians',
      header: 'Clinici Suggeriti',
      render: (m: MatchRequest & { status: MatchStatus }) => (
        <div className="flex flex-wrap gap-1.5">
          {m.suggestedClinicians.map(cId => {
            const clinician = getClinician(cId)
            if (!clinician) return null
            return (
              <div key={cId} className="flex items-center gap-1.5 px-2 py-1 bg-neutral-50 rounded-md">
                <Avatar src={clinician.avatar} alt={clinician.name} size="sm" />
                <span className="text-xs text-neutral-900">{clinician.name}</span>
              </div>
            )
          })}
        </div>
      ),
    },
    {
      key: 'requestDate',
      header: 'Data Richiesta',
      render: (m: MatchRequest & { status: MatchStatus }) => (
        <span className="text-sm text-neutral-500">{formatDate(m.requestDate)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Stato',
      render: (m: MatchRequest & { status: MatchStatus }) => {
        const s = statusMap[m.status]
        return <Badge variant={s.variant}>{s.label}</Badge>
      },
    },
    {
      key: 'actions',
      header: 'Azioni',
      render: (m: MatchRequest & { status: MatchStatus }) => {
        if (m.status !== 'pending') return <span className="text-xs text-neutral-400">--</span>
        return (
          <div className="flex gap-1.5">
            <Button size="sm" onClick={() => handleApprove(m.id)}>
              <CheckCircle className="h-3.5 w-3.5 mr-1" />Approva
            </Button>
            <Button size="sm" variant="danger" onClick={() => handleReject(m.id)}>
              <XCircle className="h-3.5 w-3.5 mr-1" />Rifiuta
            </Button>
          </div>
        )
      },
    },
  ]

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
            <GitBranch className="h-6 w-6 text-primary-600" />
            Matching Clinico
          </h1>
          <p className="text-neutral-500 mt-1">Gestisci le richieste di abbinamento paziente-clinico</p>
        </div>
        <div className="flex gap-1 p-1 bg-neutral-50 rounded-lg">
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'table' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-900'}`}
            title="Vista tabella"
          >
            <Table2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('cards')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'cards' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-900'}`}
            title="Vista schede"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      <TabBar
        tabs={[
          { id: 'all', label: 'Tutti' },
          { id: 'pending', label: 'In Attesa' },
          { id: 'matched', label: 'Abbinati' },
          { id: 'rejected', label: 'Rifiutati' },
        ]}
        activeTab={tab}
        onChange={setTab}
        className="mb-6"
      />

      {matches.length === 0 && (
        <div className="text-center py-12">
          <p className="text-neutral-500">Nessuna richiesta di matching trovata per questo filtro.</p>
        </div>
      )}

      {viewMode === 'table' && matches.length > 0 && (
        <div className="glass-card rounded-lg border border-white/20 overflow-hidden">
          <DataTable columns={columns} data={matches} />
        </div>
      )}

      {viewMode === 'cards' && matches.length > 0 && (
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
                    <Button size="sm" onClick={() => handleApprove(match.id)}>
                      <CheckCircle className="h-3.5 w-3.5 mr-1" />Conferma Matching
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleReject(match.id)}>
                      <XCircle className="h-3.5 w-3.5 mr-1" />Rifiuta
                    </Button>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
