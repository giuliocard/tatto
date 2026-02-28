export interface AdminKPI {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: string
}

export interface MatchRequest {
  id: string
  patientName: string
  patientId: string
  condition: string
  requestDate: string
  status: 'pending' | 'matched' | 'rejected'
  suggestedClinicians: string[]
}
