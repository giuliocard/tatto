'use client'

import { useState } from 'react'
import { getClinicians } from '@/lib/mock-data/clinicians'
import { Avatar, Badge } from '@/components/atoms'
import { SearchBar } from '@/components/molecules'
import { DataTable } from '@/components/organisms'
import { Star, MapPin } from 'lucide-react'

export default function AdminCliniciansPage() {
  const [search, setSearch] = useState('')
  const clinicians = getClinicians().filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.specialization.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    {
      key: 'name',
      header: 'Clinico',
      render: (c: ReturnType<typeof getClinicians>[0]) => (
        <div className="flex items-center gap-3">
          <Avatar src={c.avatar} alt={c.name} size="sm" />
          <div>
            <p className="font-medium">{c.name}</p>
            <p className="text-xs text-neutral-500">{c.title}</p>
          </div>
        </div>
      ),
    },
    { key: 'specialization', header: 'Specializzazione', render: (c: ReturnType<typeof getClinicians>[0]) => <span>{c.specialization}</span> },
    {
      key: 'location',
      header: 'Sede',
      render: (c: ReturnType<typeof getClinicians>[0]) => (
        <div className="flex items-center gap-1 text-neutral-500">
          <MapPin className="h-3.5 w-3.5" />
          <span>{c.location}</span>
        </div>
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      render: (c: ReturnType<typeof getClinicians>[0]) => (
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 text-warm-600 fill-warm-600" />
          <span className="font-medium">{c.rating}</span>
          <span className="text-neutral-500">({c.reviewCount})</span>
        </div>
      ),
    },
    {
      key: 'modality',
      header: 'Modalità',
      render: (c: ReturnType<typeof getClinicians>[0]) => <Badge variant="info">{c.modality}</Badge>,
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Clinici in Rete</h1>
      <SearchBar placeholder="Cerca clinico..." onSearch={setSearch} className="mb-6 max-w-md" />
      <div className="glass-card rounded-lg border border-white/20 overflow-hidden">
        <DataTable columns={columns} data={clinicians} />
      </div>
    </div>
  )
}
