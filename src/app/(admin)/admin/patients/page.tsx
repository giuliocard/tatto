'use client'

import { useState } from 'react'
import { getPatients } from '@/lib/mock-data/patients'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Avatar, Badge } from '@/components/atoms'
import { SearchBar } from '@/components/molecules'
import { DataTable } from '@/components/organisms'
import { formatDate } from '@/lib/utils/format'

export default function AdminPatientsPage() {
  const [search, setSearch] = useState('')
  const patients = getPatients().filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.condition.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    {
      key: 'name',
      header: 'Paziente',
      render: (p: ReturnType<typeof getPatients>[0]) => (
        <div className="flex items-center gap-3">
          <Avatar src={p.avatar} alt={p.name} size="sm" />
          <div>
            <p className="font-medium">{p.name}</p>
            <p className="text-xs text-neutral-500">{p.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'condition', header: 'Condizione', render: (p: ReturnType<typeof getPatients>[0]) => <span>{p.condition}</span> },
    {
      key: 'deviceType',
      header: 'Dispositivo',
      render: (p: ReturnType<typeof getPatients>[0]) => (
        <Badge variant="info">{p.deviceType === 'prosthesis' ? 'Protesi' : p.deviceType === 'cardiac' ? 'Cardiaco' : 'Altro'}</Badge>
      ),
    },
    {
      key: 'matchedClinician',
      header: 'Clinico Assegnato',
      render: (p: ReturnType<typeof getPatients>[0]) => {
        if (!p.matchedClinician) return <span className="text-neutral-500">—</span>
        const c = getClinician(p.matchedClinician)
        return c ? <span>{c.name}</span> : <span className="text-neutral-500">—</span>
      },
    },
    { key: 'registeredAt', header: 'Registrato', render: (p: ReturnType<typeof getPatients>[0]) => <span>{formatDate(p.registeredAt)}</span> },
    {
      key: 'status',
      header: 'Stato',
      render: (p: ReturnType<typeof getPatients>[0]) => (
        <Badge variant={p.status === 'active' ? 'success' : p.status === 'pending' ? 'warning' : 'default'}>
          {p.status === 'active' ? 'Attivo' : p.status === 'pending' ? 'Pendente' : 'Inattivo'}
        </Badge>
      ),
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Tutti i Pazienti</h1>
      <SearchBar placeholder="Cerca paziente o condizione..." onSearch={setSearch} className="mb-6 max-w-md" />
      <div className="glass-card rounded-lg border border-white/20 overflow-hidden">
        <DataTable columns={columns} data={patients} />
      </div>
    </div>
  )
}
