'use client'

import { useState } from 'react'
import { getClinicians } from '@/lib/mock-data/clinicians'
import { ClinicianCard, FilterBar } from '@/components/features/matching'

export default function MatchingPage() {
  const [search, setSearch] = useState('')
  const clinicians = getClinicians()

  const filtered = clinicians.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.specialization.toLowerCase().includes(search.toLowerCase()) ||
    c.expertise.some(e => e.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Trova il tuo Clinico</h1>
        <p className="text-neutral-500 mt-1">Professionisti selezionati e specializzati nel tuo ambito</p>
      </div>

      <FilterBar
        onSearchChange={setSearch}
        onSpecializationChange={() => {}}
        onModalityChange={() => {}}
      />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(clinician => (
          <ClinicianCard key={clinician.id} clinician={clinician} />
        ))}
      </div>
    </div>
  )
}
