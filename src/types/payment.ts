export interface Invoice {
  id: string
  patientId: string
  clinicianId: string
  amount: number
  fee: number
  netAmount: number
  date: string
  dueDate: string
  status: 'paid' | 'pending' | 'overdue'
  description: string
  sessionType: string
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'bank'
  last4: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}
