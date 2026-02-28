'use client'

import { useState } from 'react'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { it } from 'date-fns/locale'
import { cn } from '@/lib/utils/cn'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CalendarEvent } from '@/types/patient'

interface CalendarViewProps {
  events: CalendarEvent[]
  onDateSelect?: (date: Date) => void
  className?: string
}

export default function CalendarView({ events, onDateSelect, className }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const calStart = startOfWeek(monthStart, { locale: it })
  const calEnd = endOfWeek(monthEnd, { locale: it })

  const days: Date[] = []
  let day = calStart
  while (day <= calEnd) { days.push(day); day = addDays(day, 1) }

  const getEventsForDay = (d: Date) => events.filter(e => isSameDay(new Date(e.date), d))

  return (
    <div className={cn('glass-card rounded-lg border border-white/20 p-6', className)}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-neutral-900 font-lora capitalize">{format(currentMonth, 'MMMM yyyy', { locale: it })}</h2>
        <div className="flex gap-1">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-neutral-50 rounded-md"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-neutral-50 rounded-md"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-px">
        {['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(d => (
          <div key={d} className="py-2 text-center text-xs font-medium text-neutral-500">{d}</div>
        ))}
        {days.map((d, i) => {
          const dayEvents = getEventsForDay(d)
          const isToday = isSameDay(d, new Date())
          return (
            <button key={i} onClick={() => onDateSelect?.(d)} className={cn(
              'relative p-2 min-h-[60px] text-sm rounded-md transition-colors text-left',
              !isSameMonth(d, monthStart) && 'text-neutral-300',
              isSameMonth(d, monthStart) && 'text-neutral-900 hover:bg-neutral-50',
              isToday && 'bg-primary-50'
            )}>
              <span className={cn(isToday && 'font-bold text-primary-600')}>{format(d, 'd')}</span>
              {dayEvents.length > 0 && (
                <div className="mt-1 space-y-0.5">
                  {dayEvents.slice(0, 2).map(ev => (
                    <div key={ev.id} className={cn(
                      'text-[10px] px-1 py-0.5 rounded truncate',
                      ev.type === 'session' && 'bg-primary-100 text-primary-700',
                      ev.type === 'assessment' && 'bg-warm-100 text-warm-600',
                      ev.type === 'follow-up' && 'bg-info-50 text-info-600'
                    )}>{ev.title}</div>
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
