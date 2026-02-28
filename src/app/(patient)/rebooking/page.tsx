'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/molecules'
import { Button, Badge, Avatar } from '@/components/atoms'
import { CalendarView } from '@/components/organisms'
import { mockSessions, mockCalendarEvents } from '@/lib/mock-data/sessions'
import { getClinician } from '@/lib/mock-data/clinicians'
import { formatDate, formatCurrency } from '@/lib/utils/format'
import { Calendar, Clock, CheckCircle, MapPin } from 'lucide-react'
import { isSameDay, format } from 'date-fns'
import { it } from 'date-fns/locale'
import type { CalendarEvent } from '@/types/patient'

const timeSlots = [
  { time: '09:00', label: '09:00' },
  { time: '10:00', label: '10:00' },
  { time: '11:00', label: '11:00' },
  { time: '14:00', label: '14:00' },
  { time: '15:00', label: '15:00' },
  { time: '16:00', label: '16:00' },
  { time: '17:00', label: '17:00' },
]

// Simulate some unavailable slots (already booked)
const unavailableSlots: Record<string, string[]> = {
  '2026-03-07': ['10:00'],
  '2026-03-10': ['09:00', '14:00'],
  '2026-03-14': ['11:00', '16:00'],
}

export default function RebookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [booked, setBooked] = useState(false)
  const router = useRouter()

  // Current session data (last completed or next scheduled)
  const currentSession = mockSessions.find(s => s.patientId === 'pt-001' && s.status === 'completed')
  const nextSession = mockSessions.find(s => s.patientId === 'pt-001' && s.status === 'scheduled')
  const clinician = getClinician(currentSession?.clinicianId || 'cl-001')

  // Available time slots for the selected date
  const availableTimeSlotsForDate = useMemo(() => {
    if (!selectedDate) return []
    const dateKey = format(selectedDate, 'yyyy-MM-dd')
    const blocked = unavailableSlots[dateKey] || []
    // Also block slots that already have calendar events
    const eventTimes = mockCalendarEvents
      .filter(ev => isSameDay(new Date(ev.date), selectedDate))
      .map(ev => ev.time)
    const allBlocked = [...blocked, ...eventTimes]
    return timeSlots.map(slot => ({
      ...slot,
      available: !allBlocked.includes(slot.time),
    }))
  }, [selectedDate])

  // Calendar events for display
  const calendarEvents: CalendarEvent[] = [
    ...mockCalendarEvents,
    // Add a "new booking" event if selected
    ...(selectedDate && selectedTime ? [{
      id: 'new-booking',
      title: 'Nuova Prenotazione',
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      type: 'session' as const,
      clinicianName: clinician?.name,
    }] : []),
  ]

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleBook = () => {
    setBooked(true)
  }

  if (booked) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="inline-flex p-4 bg-success-50 rounded-full mb-6">
          <CheckCircle className="h-10 w-10 text-success-600" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Seduta Prenotata</h1>
        <p className="text-neutral-500 mb-2">
          La tua prossima seduta con {clinician?.name} è stata confermata per il
        </p>
        <p className="text-lg font-semibold text-primary-600 mb-6">
          {selectedDate && format(selectedDate, "EEEE d MMMM yyyy", { locale: it })} alle {selectedTime}
        </p>
        <p className="text-sm text-neutral-400 mb-8">Riceverai una notifica di promemoria 24 ore prima della seduta.</p>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => router.push('/calendar')}>Vai al Calendario</Button>
          <Button onClick={() => router.push('/dashboard')}>Torna alla Dashboard</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Prenota Prossima Seduta</h1>
        <p className="text-neutral-500 mt-1">Seleziona data e orario per la tua prossima seduta</p>
      </div>

      {/* Current Session Info */}
      {clinician && (
        <Card glass className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar src={clinician.avatar} alt={clinician.name} size="lg" />
              <div>
                <h2 className="text-base font-semibold text-neutral-900">{clinician.name}</h2>
                <p className="text-sm text-neutral-500">{clinician.title}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1 text-xs text-neutral-500">
                    <MapPin className="h-3 w-3" />
                    {clinician.location}
                  </div>
                  <Badge variant="info">{clinician.modality}</Badge>
                </div>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              {currentSession && (
                <div className="text-sm text-neutral-500">
                  <p>Ultima seduta: {formatDate(currentSession.date)}</p>
                </div>
              )}
              {nextSession && (
                <div className="text-sm text-primary-600 font-medium mt-1">
                  Prossima: {formatDate(nextSession.date)} alle {nextSession.time}
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <CalendarView
            events={calendarEvents}
            onDateSelect={handleDateSelect}
          />
          <p className="text-xs text-neutral-400 mt-2 px-1">
            Clicca su un giorno per visualizzare gli orari disponibili. I giorni con eventi mostrano le sedute già programmate.
          </p>
        </div>

        {/* Time Slot Picker + Booking Summary */}
        <div className="space-y-4">
          <Card glass>
            <h3 className="text-base font-semibold text-neutral-900 font-lora mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary-600" />
              Orari Disponibili
            </h3>

            {!selectedDate ? (
              <div className="text-center py-8">
                <Calendar className="h-8 w-8 text-neutral-300 mx-auto mb-2" />
                <p className="text-sm text-neutral-500">Seleziona un giorno dal calendario per vedere gli orari disponibili</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-neutral-500 mb-3 capitalize">
                  {format(selectedDate, "EEEE d MMMM", { locale: it })}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {availableTimeSlotsForDate.map(slot => (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`px-3 py-2.5 text-sm font-medium rounded-md border transition-all ${
                        !slot.available
                          ? 'border-neutral-200 text-neutral-300 bg-neutral-50 cursor-not-allowed line-through'
                          : selectedTime === slot.time
                            ? 'border-primary-600 bg-primary-50 text-primary-900 ring-2 ring-primary-600'
                            : 'border-neutral-300 text-neutral-900 hover:border-primary-500 hover:bg-primary-50/50'
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
                {availableTimeSlotsForDate.every(s => !s.available) && (
                  <p className="text-sm text-warning-600 mt-3 text-center">Nessun orario disponibile per questa data. Seleziona un altro giorno.</p>
                )}
              </>
            )}
          </Card>

          {/* Booking Summary */}
          <Card glass>
            <h3 className="text-base font-semibold text-neutral-900 font-lora mb-4">Riepilogo</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Clinico</span>
                <span className="text-neutral-900 font-medium">{clinician?.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Data</span>
                <span className="text-neutral-900 font-medium">
                  {selectedDate ? format(selectedDate, "d MMM yyyy", { locale: it }) : '--'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Orario</span>
                <span className="text-neutral-900 font-medium">{selectedTime || '--'}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Durata</span>
                <span className="text-neutral-900 font-medium">50 min</span>
              </div>
              <div className="border-t border-neutral-200 pt-3 flex items-center justify-between">
                <span className="text-sm text-neutral-500">Costo seduta</span>
                <span className="text-lg font-bold text-neutral-900">
                  {formatCurrency(clinician?.pricePerSession || 80)}
                </span>
              </div>
            </div>

            <Button
              className="mt-4"
              fullWidth
              disabled={!selectedDate || !selectedTime}
              onClick={handleBook}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Conferma Prenotazione
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
