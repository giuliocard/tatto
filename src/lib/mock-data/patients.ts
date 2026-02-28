import { Patient } from '@/types/patient'

export const mockPatients: Patient[] = [
  {
    id: 'pt-001',
    name: 'Laura Moretti',
    email: 'laura.moretti@email.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    dateOfBirth: '1985-03-15',
    condition: 'Amputazione arto inferiore',
    deviceType: 'prosthesis',
    registeredAt: '2026-01-15',
    status: 'active',
    triageCompleted: true,
    matchedClinician: 'cl-001',
  },
  {
    id: 'pt-002',
    name: 'Giuseppe Esposito',
    email: 'giuseppe.esposito@email.com',
    dateOfBirth: '1972-08-22',
    condition: 'Impianto ICD',
    deviceType: 'cardiac',
    registeredAt: '2026-02-01',
    status: 'active',
    triageCompleted: true,
    matchedClinician: 'cl-002',
  },
  {
    id: 'pt-003',
    name: 'Maria Colombo',
    email: 'maria.colombo@email.com',
    dateOfBirth: '1990-11-03',
    condition: 'Protesi arto superiore',
    deviceType: 'prosthesis',
    registeredAt: '2026-02-10',
    status: 'pending',
    triageCompleted: false,
  },
  {
    id: 'pt-004',
    name: 'Roberto Ricci',
    email: 'roberto.ricci@email.com',
    dateOfBirth: '1968-05-17',
    condition: 'Pacemaker',
    deviceType: 'cardiac',
    registeredAt: '2026-02-20',
    status: 'active',
    triageCompleted: true,
    matchedClinician: 'cl-004',
  },
]

export function getPatient(id: string): Patient | undefined {
  return mockPatients.find(p => p.id === id)
}

export function getPatients(): Patient[] {
  return mockPatients
}
