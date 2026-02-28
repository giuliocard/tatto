'use client'

import { useState } from 'react'
import { SearchBar } from '@/components/molecules'
import { Select } from '@/components/atoms'

interface FilterBarProps {
  onSearchChange: (query: string) => void
  onSpecializationChange: (value: string) => void
  onModalityChange: (value: string) => void
}

const specializations = [
  { value: '', label: 'Tutte le specializzazioni' },
  { value: 'psicoterapia', label: 'Psicoterapia' },
  { value: 'psicologia-clinica', label: 'Psicologia Clinica' },
  { value: 'neuropsicologia', label: 'Neuropsicologia' },
  { value: 'psichiatria', label: 'Psichiatria' },
]

const modalities = [
  { value: '', label: 'Tutte le modalità' },
  { value: 'presenza', label: 'In presenza' },
  { value: 'remoto', label: 'Remoto' },
]

export default function FilterBar({ onSearchChange, onSpecializationChange, onModalityChange }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <SearchBar placeholder="Cerca clinico..." onSearch={onSearchChange} className="flex-1" />
      <Select options={specializations} onChange={e => onSpecializationChange(e.target.value)} className="sm:w-52" />
      <Select options={modalities} onChange={e => onModalityChange(e.target.value)} className="sm:w-44" />
    </div>
  )
}
