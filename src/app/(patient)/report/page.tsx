'use client'

import { Card } from '@/components/molecules'
import { Badge, Progress } from '@/components/atoms'
import { FileText, TrendingUp, Calendar } from 'lucide-react'

export default function ReportPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary-600" />
          Report Clinico
        </h1>
        <p className="text-neutral-500 mt-1">Riepilogo del tuo percorso terapeutico</p>
      </div>

      <div className="space-y-6">
        {/* Overview */}
        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Panoramica</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Sedute Totali', value: '4' },
              { label: 'Durata Percorso', value: '6 sett.' },
              { label: 'Prossima Seduta', value: '7 Mar' },
              { label: 'Stato', value: 'Attivo' },
            ].map(item => (
              <div key={item.label} className="text-center p-3 bg-neutral-50 rounded-md">
                <p className="text-xs text-neutral-500">{item.label}</p>
                <p className="text-lg font-bold text-neutral-900 mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Progress scores */}
        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Progressi PBP-Q</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-500">Benessere Psicologico</span>
                <span className="text-neutral-900 font-medium">+12%</span>
              </div>
              <div className="flex gap-2 items-center">
                <Progress value={55} className="flex-1" />
                <TrendingUp className="h-4 w-4 text-success-600" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-500">Relazioni Interpersonali</span>
                <span className="text-neutral-900 font-medium">+8%</span>
              </div>
              <div className="flex gap-2 items-center">
                <Progress value={68} className="flex-1" />
                <TrendingUp className="h-4 w-4 text-success-600" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-500">Autonomia e Sicurezza</span>
                <span className="text-neutral-900 font-medium">+15%</span>
              </div>
              <div className="flex gap-2 items-center">
                <Progress value={72} className="flex-1" />
                <TrendingUp className="h-4 w-4 text-success-600" />
              </div>
            </div>
          </div>
        </Card>

        {/* Session history */}
        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Cronologia Sedute</h2>
          <div className="space-y-3">
            {[
              { date: '21 Feb 2026', type: 'Regolare', status: 'completed', note: 'Progressi nell\'accettazione' },
              { date: '14 Feb 2026', type: 'Intake', status: 'completed', note: 'Prima valutazione clinica' },
              { date: '28 Feb 2026', type: 'Regolare', status: 'scheduled', note: 'Focus adattamento protesi' },
              { date: '7 Mar 2026', type: 'Valutazione', status: 'scheduled', note: 'PBP-Q intermedio' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-md bg-neutral-50/50">
                <Calendar className="h-4 w-4 text-primary-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900">{s.type} — {s.date}</p>
                  <p className="text-xs text-neutral-500">{s.note}</p>
                </div>
                <Badge variant={s.status === 'completed' ? 'success' : 'info'}>{s.status === 'completed' ? 'Completata' : 'Programmata'}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
