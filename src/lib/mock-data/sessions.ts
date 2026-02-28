import { Session, CalendarEvent } from '@/types/patient'

export const mockSessions: Session[] = [
  {
    id: 'ses-001',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    date: '2026-02-28',
    time: '10:00',
    duration: 50,
    type: 'regular',
    status: 'scheduled',
    notes: 'Terza seduta. Focus su adattamento alla protesi e immagine corporea.',
  },
  {
    id: 'ses-002',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    date: '2026-02-21',
    time: '10:00',
    duration: 50,
    type: 'regular',
    status: 'completed',
    notes: 'Progressi nell\'accettazione. Riduzione ansia sociale.',
  },
  {
    id: 'ses-003',
    patientId: 'pt-002',
    clinicianId: 'cl-002',
    date: '2026-03-01',
    time: '14:30',
    duration: 50,
    type: 'regular',
    status: 'scheduled',
  },
  {
    id: 'ses-004',
    patientId: 'pt-001',
    clinicianId: 'cl-001',
    date: '2026-03-07',
    time: '10:00',
    duration: 50,
    type: 'assessment',
    status: 'scheduled',
    notes: 'Valutazione intermedia PBP-Q.',
  },
  {
    id: 'ses-005',
    patientId: 'pt-004',
    clinicianId: 'cl-004',
    date: '2026-03-03',
    time: '11:00',
    duration: 50,
    type: 'intake',
    status: 'scheduled',
  },
]

export const mockCalendarEvents: CalendarEvent[] = [
  { id: 'ev-001', title: 'Seduta con Dr.ssa Bianchi', date: '2026-02-28', time: '10:00', type: 'session', clinicianName: 'Dr.ssa Giulia Bianchi' },
  { id: 'ev-002', title: 'Valutazione Intermedia', date: '2026-03-07', time: '10:00', type: 'assessment', clinicianName: 'Dr.ssa Giulia Bianchi' },
  { id: 'ev-003', title: 'Follow-up Telefonico', date: '2026-03-14', time: '15:00', type: 'follow-up', clinicianName: 'Dr.ssa Giulia Bianchi' },
  { id: 'ev-004', title: 'Seduta con Dr. Rossi', date: '2026-03-01', time: '14:30', type: 'session', clinicianName: 'Dr. Marco Rossi' },
  { id: 'ev-005', title: 'Seduta con Dr. Ferri', date: '2026-03-03', time: '11:00', type: 'session', clinicianName: 'Dr. Alessandro Ferri' },
]

export function getSessions(patientId?: string): Session[] {
  if (patientId) return mockSessions.filter(s => s.patientId === patientId)
  return mockSessions
}

export function getSession(id: string): Session | undefined {
  return mockSessions.find(s => s.id === id)
}

export function getCalendarEvents(): CalendarEvent[] {
  return mockCalendarEvents
}
