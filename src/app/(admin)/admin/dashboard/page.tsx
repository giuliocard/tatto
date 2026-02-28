'use client'

import { getAdminKPIs } from '@/lib/mock-data/admin-kpi'
import { KPIGrid } from '@/components/organisms'
import { Card } from '@/components/molecules'
import { Badge } from '@/components/atoms'
import { getPatients } from '@/lib/mock-data/patients'
import { getClinicians } from '@/lib/mock-data/clinicians'
import { TrendingUp, Users, Activity } from 'lucide-react'

export default function AdminDashboard() {
  const kpis = getAdminKPIs()
  const recentPatients = getPatients().slice(0, 3)
  const clinicians = getClinicians()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Dashboard Admin</h1>
        <p className="text-neutral-500 mt-1">Panoramica della piattaforma Tatto</p>
      </div>

      <KPIGrid kpis={kpis} className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Ultimi Pazienti Registrati</h2>
          <div className="space-y-3">
            {recentPatients.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-md bg-neutral-50/50">
                <div>
                  <p className="text-sm font-medium text-neutral-900">{p.name}</p>
                  <p className="text-xs text-neutral-500">{p.condition}</p>
                </div>
                <Badge variant={p.status === 'active' ? 'success' : 'warning'}>
                  {p.status === 'active' ? 'Attivo' : 'Pendente'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card glass>
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Clinici in Rete</h2>
          <div className="space-y-3">
            {clinicians.slice(0, 4).map(c => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-md bg-neutral-50/50">
                <div>
                  <p className="text-sm font-medium text-neutral-900">{c.name}</p>
                  <p className="text-xs text-neutral-500">{c.specialization} — {c.location}</p>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5 text-success-600" />
                  <span className="text-sm text-neutral-900">{c.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
