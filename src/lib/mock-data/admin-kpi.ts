import { AdminKPI, MatchRequest } from '@/types/admin'

export const mockAdminKPIs: AdminKPI[] = [
  { label: 'Pazienti Attivi', value: 127, change: 12, changeLabel: 'vs mese scorso' },
  { label: 'Clinici in Rete', value: 12, change: 2, changeLabel: 'nuovi questo mese' },
  { label: 'Sedute Completate', value: 89, change: 15, changeLabel: 'vs mese scorso' },
  { label: 'Matching in Attesa', value: 5, change: -3, changeLabel: 'vs settimana scorsa' },
  { label: 'Fatturato Mensile', value: '\u20AC8.540', change: 18, changeLabel: 'vs mese scorso' },
  { label: 'Tasso Completamento', value: '78%', change: 5, changeLabel: 'vs mese scorso' },
]

export const mockMatchRequests: MatchRequest[] = [
  {
    id: 'mr-001',
    patientName: 'Maria Colombo',
    patientId: 'pt-003',
    condition: 'Protesi arto superiore',
    requestDate: '2026-02-25',
    status: 'pending',
    suggestedClinicians: ['cl-001', 'cl-003'],
  },
  {
    id: 'mr-002',
    patientName: 'Anna Greco',
    patientId: 'pt-005',
    condition: 'Impianto pacemaker',
    requestDate: '2026-02-26',
    status: 'pending',
    suggestedClinicians: ['cl-002', 'cl-004'],
  },
  {
    id: 'mr-003',
    patientName: 'Paolo Martinelli',
    patientId: 'pt-006',
    condition: 'Phantom limb pain',
    requestDate: '2026-02-20',
    status: 'matched',
    suggestedClinicians: ['cl-003'],
  },
]

export function getAdminKPIs(): AdminKPI[] {
  return mockAdminKPIs
}

export function getMatchRequests(status?: string): MatchRequest[] {
  if (status && status !== 'all') return mockMatchRequests.filter(m => m.status === status)
  return mockMatchRequests
}
