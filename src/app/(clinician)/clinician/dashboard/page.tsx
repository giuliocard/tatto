'use client'

import { useAuth } from '@/context/AuthContext'
import { StatCard, Card } from '@/components/molecules'
import { Badge, Avatar } from '@/components/atoms'
import { Users, Calendar, Clock, TrendingUp, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { mockSessions } from '@/lib/mock-data/sessions'
import { mockPatients } from '@/lib/mock-data/patients'
import { formatDate } from '@/lib/utils/format'

export default function ClinicianDashboard() {
  const { user } = useAuth()
  const todaySessions = mockSessions.filter(s => s.clinicianId === 'cl-001' && s.status === 'scheduled')
  const activePatients = mockPatients.filter(p => p.matchedClinician === 'cl-001')

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Buongiorno, {user?.name?.split(' ').pop()}</h1>
        <p className="text-neutral-500 mt-1">Ecco il riepilogo della tua attività</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Pazienti Attivi" value={activePatients.length} icon={<Users className="h-5 w-5" />} />
        <StatCard label="Sedute Oggi" value={1} icon={<Calendar className="h-5 w-5" />} />
        <StatCard label="Sedute Settimana" value={4} change={20} changeLabel="vs scorsa" icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Tasso Completamento" value="92%" icon={<TrendingUp className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900 font-lora">Prossime Sedute</h2>
            <Link href="/clinician/sessions" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              Vedi tutte <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {todaySessions.slice(0, 4).map(session => {
              const patient = mockPatients.find(p => p.id === session.patientId)
              return (
                <div key={session.id} className="flex items-center gap-3 p-3 rounded-md bg-neutral-50/50">
                  <Avatar src={patient?.avatar} alt={patient?.name || ''} size="sm" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">{patient?.name}</p>
                    <p className="text-xs text-neutral-500">{formatDate(session.date)} alle {session.time}</p>
                  </div>
                  <Badge variant={session.type === 'intake' ? 'warning' : session.type === 'assessment' ? 'info' : 'default'}>{session.type}</Badge>
                </div>
              )
            })}
          </div>
        </Card>

        <Card glass>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900 font-lora">Pazienti Attivi</h2>
            <Link href="/clinician/patients" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              Vedi tutti <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {activePatients.map(patient => (
              <Link key={patient.id} href={`/clinician/patients/${patient.id}`} className="flex items-center gap-3 p-3 rounded-md hover:bg-neutral-50 transition-colors">
                <Avatar src={patient.avatar} alt={patient.name} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">{patient.name}</p>
                  <p className="text-xs text-neutral-500">{patient.condition}</p>
                </div>
                <Badge variant="success">Attivo</Badge>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
