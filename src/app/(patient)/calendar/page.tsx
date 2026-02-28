'use client'

import { useState } from 'react'
import { CalendarView } from '@/components/organisms'
import { Card } from '@/components/molecules'
import { Badge } from '@/components/atoms'
import { getCalendarEvents } from '@/lib/mock-data/sessions'
import { formatDate, formatTime } from '@/lib/utils/format'
import { isSameDay, format } from 'date-fns'
import { it } from 'date-fns/locale'

export default function CalendarPage() {
  const events = getCalendarEvents()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const dayEvents = events.filter(e => isSameDay(new Date(e.date), selectedDate))

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Calendario</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CalendarView events={events} onDateSelect={setSelectedDate} />
        </div>
        <div>
          <Card glass>
            <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4 capitalize">
              {format(selectedDate, 'd MMMM yyyy', { locale: it })}
            </h2>
            {dayEvents.length > 0 ? (
              <div className="space-y-3">
                {dayEvents.map(event => (
                  <div key={event.id} className="p-3 rounded-md bg-neutral-50/50">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-neutral-900">{event.title}</p>
                      <Badge variant={event.type === 'session' ? 'info' : event.type === 'assessment' ? 'warning' : 'default'}>{event.type}</Badge>
                    </div>
                    <p className="text-xs text-neutral-500">{event.time} — {event.clinicianName}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-500 py-8 text-center">Nessun appuntamento per questa data</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
