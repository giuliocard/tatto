'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/molecules'
import { Button, Badge } from '@/components/atoms'
import { Calendar, Clock, CheckCircle } from 'lucide-react'

const availableSlots = [
  { date: '2026-03-10', time: '10:00', label: 'Lunedi 10 Mar, 10:00' },
  { date: '2026-03-10', time: '14:00', label: 'Lunedi 10 Mar, 14:00' },
  { date: '2026-03-12', time: '10:00', label: 'Mercoledi 12 Mar, 10:00' },
  { date: '2026-03-14', time: '11:00', label: 'Venerdi 14 Mar, 11:00' },
  { date: '2026-03-14', time: '16:00', label: 'Venerdi 14 Mar, 16:00' },
]

export default function RebookingPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const [booked, setBooked] = useState(false)
  const router = useRouter()

  if (booked) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="inline-flex p-4 bg-success-50 rounded-full mb-6">
          <CheckCircle className="h-10 w-10 text-success-600" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Seduta Prenotata</h1>
        <p className="text-neutral-500 mb-8">La tua prossima seduta è stata confermata. Riceverai una notifica di promemoria.</p>
        <Button onClick={() => router.push('/dashboard')}>Torna alla Dashboard</Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Prenota Prossima Seduta</h1>
        <p className="text-neutral-500 mt-1">Seleziona un orario disponibile con Dr.ssa Giulia Bianchi</p>
      </div>

      <Card glass>
        <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Slot Disponibili</h2>
        <div className="space-y-2">
          {availableSlots.map(slot => (
            <button
              key={slot.label}
              onClick={() => setSelected(slot.label)}
              className={`w-full flex items-center gap-3 p-4 rounded-md border text-left transition-colors ${selected === slot.label ? 'border-primary-600 bg-primary-50' : 'border-neutral-300/50 hover:border-primary-500'}`}
            >
              <Calendar className="h-4 w-4 text-primary-600 shrink-0" />
              <span className="text-sm font-medium text-neutral-900">{slot.label}</span>
              <Clock className="h-4 w-4 text-neutral-500 ml-auto" />
              <span className="text-sm text-neutral-500">50 min</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between p-4 bg-neutral-50 rounded-md">
          <span className="text-sm text-neutral-500">Costo seduta</span>
          <span className="text-lg font-bold text-neutral-900">€80,00</span>
        </div>

        <Button className="mt-4" fullWidth disabled={!selected} onClick={() => setBooked(true)}>
          Conferma Prenotazione
        </Button>
      </Card>
    </div>
  )
}
