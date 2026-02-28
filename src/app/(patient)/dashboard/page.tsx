'use client'

import { useAuth } from '@/context/AuthContext'
import { Card, StatCard } from '@/components/molecules'
import { Button, Badge, Avatar } from '@/components/atoms'
import { Calendar, MessageSquare, Clock, ArrowRight, Activity, Heart, Brain } from 'lucide-react'
import Link from 'next/link'
import { mockSessions } from '@/lib/mock-data/sessions'
import { mockConversations } from '@/lib/mock-data/messages'
import { formatDate } from '@/lib/utils/format'

export default function PatientDashboard() {
  const { user } = useAuth()
  const upcomingSessions = mockSessions.filter(s => s.status === 'scheduled' && s.patientId === 'pt-001').slice(0, 3)
  const unreadMessages = mockConversations.filter(c => c.unreadCount > 0).length

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Ciao, {user?.name?.split(' ')[0]}</h1>
        <p className="text-neutral-500 mt-1">Ecco un riepilogo del tuo percorso</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Prossima Seduta" value="28 Feb" icon={<Calendar className="h-5 w-5" />} />
        <StatCard label="Sedute Completate" value={2} change={50} changeLabel="vs mese scorso" icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Messaggi non letti" value={unreadMessages} icon={<MessageSquare className="h-5 w-5" />} />
        <StatCard label="Progresso Percorso" value="25%" icon={<Activity className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming sessions */}
        <Card glass>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900 font-lora">Prossimi Appuntamenti</h2>
            <Link href="/calendar" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              Vedi tutti <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingSessions.map(session => (
              <div key={session.id} className="flex items-center gap-3 p-3 rounded-md bg-neutral-50/50">
                <div className="p-2 bg-primary-100 rounded-md">
                  <Calendar className="h-4 w-4 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">Seduta {session.type === 'assessment' ? 'di Valutazione' : 'Regolare'}</p>
                  <p className="text-xs text-neutral-500">{formatDate(session.date)} alle {session.time}</p>
                </div>
                <Badge variant={session.type === 'assessment' ? 'warning' : 'info'}>{session.type}</Badge>
              </div>
            ))}
            {upcomingSessions.length === 0 && (
              <p className="text-sm text-neutral-500 py-4 text-center">Nessun appuntamento programmato</p>
            )}
          </div>
        </Card>

        {/* Quick actions */}
        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Azioni Rapide</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { href: '/messages', icon: MessageSquare, label: 'Messaggi', color: 'bg-primary-100 text-primary-600' },
              { href: '/calendar', icon: Calendar, label: 'Calendario', color: 'bg-info-50 text-info-600' },
              { href: '/image-studio', icon: Brain, label: 'Image Studio', color: 'bg-warm-100 text-warm-600' },
              { href: '/payments', icon: Heart, label: 'Pagamenti', color: 'bg-success-50 text-success-600' },
            ].map(({ href, icon: Icon, label, color }) => (
              <Link key={href} href={href} className="flex items-center gap-3 p-3 rounded-md border border-neutral-300/30 hover:bg-neutral-50 transition-colors">
                <div className={`p-2 rounded-md ${color}`}><Icon className="h-4 w-4" /></div>
                <span className="text-sm font-medium text-neutral-900">{label}</span>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
