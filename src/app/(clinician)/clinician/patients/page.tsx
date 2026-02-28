'use client'

import { useState } from 'react'
import { getPatients } from '@/lib/mock-data/patients'
import { Avatar, Badge } from '@/components/atoms'
import { SearchBar } from '@/components/molecules'
import { DataTable } from '@/components/organisms'
import Link from 'next/link'
import { formatDate } from '@/lib/utils/format'

export default function ClinicianPatientsPage() {
  const [search, setSearch] = useState('')
  const patients = getPatients().filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    {
      key: 'name',
      header: 'Paziente',
      render: (p: ReturnType<typeof getPatients>[0]) => (
        <Link href={`/clinician/patients/${p.id}`} className="flex items-center gap-3 hover:text-primary-600">
          <Avatar src={p.avatar} alt={p.name} size="sm" />
          <div>
            <p className="font-medium">{p.name}</p>
            <p className="text-xs text-neutral-500">{p.email}</p>
          </div>
        </Link>
      ),
    },
    { key: 'condition', header: 'Condizione', render: (p: ReturnType<typeof getPatients>[0]) => <span>{p.condition}</span> },
    { key: 'registeredAt', header: 'Registrato il', render: (p: ReturnType<typeof getPatients>[0]) => <span>{formatDate(p.registeredAt)}</span> },
    {
      key: 'status',
      header: 'Stato',
      render: (p: ReturnType<typeof getPatients>[0]) => (
        <Badge variant={p.status === 'active' ? 'success' : p.status === 'pending' ? 'warning' : 'default'}>
          {p.status === 'active' ? 'Attivo' : p.status === 'pending' ? 'In attesa' : 'Inattivo'}
        </Badge>
      ),
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">I Miei Pazienti</h1>
      <SearchBar placeholder="Cerca paziente..." onSearch={setSearch} className="mb-6 max-w-md" />
      <div className="glass-card rounded-lg border border-white/20 overflow-hidden">
        <DataTable columns={columns} data={patients} />
      </div>
    </div>
  )
}
