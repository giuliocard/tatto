export interface Clinician {
  id: string
  name: string
  title: string
  specialization: string
  expertise: string[]
  approach: string
  location: string
  modality: string
  availability: string
  avatar: string
  rating: number
  reviewCount: number
  bio: string
  languages: string[]
  pricePerSession: number
}

export interface Availability {
  id: string
  dayOfWeek: number
  startTime: string
  endTime: string
  isActive: boolean
}
