'use client'

import { useState } from 'react'
import { Card } from '@/components/molecules'
import { Button, Toggle } from '@/components/atoms'
import { Clock, Save } from 'lucide-react'

const DAYS = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì']

interface DaySlot {
  day: string
  active: boolean
  start: string
  end: string
}

export default function AvailabilityPage() {
  const [slots, setSlots] = useState<DaySlot[]>([
    { day: 'Lunedì', active: true, start: '09:00', end: '18:00' },
    { day: 'Martedì', active: true, start: '09:00', end: '18:00' },
    { day: 'Mercoledì', active: true, start: '09:00', end: '18:00' },
    { day: 'Giovedì', active: false, start: '09:00', end: '18:00' },
    { day: 'Venerdì', active: false, start: '09:00', end: '18:00' },
  ])
  const [saved, setSaved] = useState(false)

  const updateSlot = (index: number, field: keyof DaySlot, value: string | boolean) => {
    setSlots(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s))
    setSaved(false)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
          <Clock className="h-6 w-6 text-primary-600" />
          Disponibilità
        </h1>
        <p className="text-neutral-500 mt-1">Configura i tuoi orari di disponibilità per le sedute</p>
      </div>

      <Card glass>
        <div className="space-y-4">
          {slots.map((slot, i) => (
            <div key={slot.day} className="flex items-center gap-4 p-3 rounded-md bg-neutral-50/50">
              <Toggle enabled={slot.active} onChange={v => updateSlot(i, 'active', v)} />
              <span className="w-24 text-sm font-medium text-neutral-900">{slot.day}</span>
              {slot.active ? (
                <div className="flex items-center gap-2 flex-1">
                  <input type="time" value={slot.start} onChange={e => updateSlot(i, 'start', e.target.value)} className="px-3 py-1.5 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                  <span className="text-neutral-500">—</span>
                  <input type="time" value={slot.end} onChange={e => updateSlot(i, 'end', e.target.value)} className="px-3 py-1.5 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              ) : (
                <span className="text-sm text-neutral-500">Non disponibile</span>
              )}
            </div>
          ))}
        </div>

        <Button className="mt-6" fullWidth onClick={() => setSaved(true)}>
          <Save className="h-4 w-4 mr-2" />{saved ? 'Salvato!' : 'Salva Disponibilità'}
        </Button>
      </Card>
    </div>
  )
}
