export interface Patient {
  id: string
  name: string
  email: string
  avatar?: string
  dateOfBirth: string
  condition: string
  deviceType: 'prosthesis' | 'cardiac' | 'other'
  registeredAt: string
  status: 'active' | 'inactive' | 'pending'
  triageCompleted: boolean
  matchedClinician?: string
}

export interface TriageAnswer {
  questionId: string
  value: number
}

export interface TriageResult {
  result: 'PERTINENT' | 'NOT_PERTINENT'
  explanation: string
  scores: {
    pw: number
    ir: number
    as: number
    overall: number
  }
}

export interface Session {
  id: string
  patientId: string
  clinicianId: string
  date: string
  time: string
  duration: number
  type: 'intake' | 'regular' | 'assessment' | 'follow-up'
  status: 'scheduled' | 'completed' | 'cancelled'
  notes?: string
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: 'session' | 'assessment' | 'follow-up'
  clinicianName?: string
}
