import { Invoice, PaymentMethod } from '@/types/payment'

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-001',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    amount: 80,
    fee: 9.6,
    netAmount: 70.4,
    date: '2026-02-21',
    dueDate: '2026-03-21',
    status: 'paid',
    description: 'Seduta psicoterapia — 21 Feb 2026',
    sessionType: 'Seduta Regolare',
  },
  {
    id: 'inv-002',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    amount: 60,
    fee: 7.2,
    netAmount: 52.8,
    date: '2026-02-14',
    dueDate: '2026-03-14',
    status: 'paid',
    description: 'Colloquio intake — 14 Feb 2026',
    sessionType: 'Intake',
  },
  {
    id: 'inv-003',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    amount: 80,
    fee: 9.6,
    netAmount: 70.4,
    date: '2026-02-28',
    dueDate: '2026-03-28',
    status: 'pending',
    description: 'Seduta psicoterapia — 28 Feb 2026',
    sessionType: 'Seduta Regolare',
  },
]

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm-001',
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    expiryMonth: 12,
    expiryYear: 2028,
    isDefault: true,
  },
]

export function getInvoices(patientId?: string): Invoice[] {
  if (patientId) return mockInvoices.filter(i => i.patientId === patientId)
  return mockInvoices
}

export function getInvoice(id: string): Invoice | undefined {
  return mockInvoices.find(i => i.id === id)
}

export function getPaymentMethods(): PaymentMethod[] {
  return mockPaymentMethods
}
