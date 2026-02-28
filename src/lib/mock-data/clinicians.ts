import { Clinician } from '@/types/clinician'

export const mockClinicians: Clinician[] = [
  {
    id: 'cl-001',
    name: 'Dr.ssa Giulia Bianchi',
    title: 'Psicoterapeuta Psicoanalitica',
    specialization: 'Psicoterapia Psicoanalitica',
    expertise: ['Amputazioni', 'Protesi Arto Superiore', 'Trauma Corporeo'],
    approach: 'Focus Corporeo-Identitario',
    location: 'Milano',
    modality: 'In presenza / Remoto',
    availability: 'Lun-Mer, 9:00-18:00',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    reviewCount: 47,
    bio: 'Specializzata nel supporto psicologico a pazienti con amputazioni e protesi. Approccio integrato che unisce psicoterapia psicoanalitica e tecniche corporee per favorire l\'adattamento alla nuova immagine corporea.',
    languages: ['Italiano', 'Inglese'],
    pricePerSession: 80,
  },
  {
    id: 'cl-002',
    name: 'Dr. Marco Rossi',
    title: 'Psicologo Clinico',
    specialization: 'Psicologia Clinica',
    expertise: ['Trapianti Organo', 'Chirurgia Ricostruttiva', 'Device Cardiaci'],
    approach: 'Modello Biopsicosociale',
    location: 'Bologna',
    modality: 'In presenza / Remoto',
    availability: 'Gio-Ven, 10:00-19:00',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
    rating: 4.6,
    reviewCount: 32,
    bio: 'Esperto in psicologia della salute con focus sui pazienti portatori di dispositivi cardiaci impiantabili. Utilizza un modello biopsicosociale per affrontare ansia, depressione e adattamento post-impianto.',
    languages: ['Italiano'],
    pricePerSession: 80,
  },
  {
    id: 'cl-003',
    name: 'Dr.ssa Elena Conti',
    title: 'Neuropsicologa',
    specialization: 'Neuropsicologia Clinica',
    expertise: ['Phantom Limb Pain', 'Neuroriabilitazione', 'Dolore Cronico'],
    approach: 'Cognitivo-Comportamentale',
    location: 'Roma',
    modality: 'Remoto',
    availability: 'Lun-Ven, 14:00-20:00',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964f137?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 58,
    bio: 'Neuropsicologa specializzata nella gestione del dolore da arto fantasma e nella neuroriabilitazione. Integra tecniche cognitivo-comportamentali con protocolli di mirror therapy.',
    languages: ['Italiano', 'Inglese', 'Francese'],
    pricePerSession: 90,
  },
  {
    id: 'cl-004',
    name: 'Dr. Alessandro Ferri',
    title: 'Psichiatra',
    specialization: 'Psichiatria di Consultazione',
    expertise: ['ICD/Pacemaker', 'Ansia Cardiaca', 'PTSD Post-Intervento'],
    approach: 'Integrato Farmaco-Psicoterapico',
    location: 'Torino',
    modality: 'In presenza / Remoto',
    availability: 'Mar-Gio, 9:00-17:00',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&h=150&fit=crop&crop=face',
    rating: 4.7,
    reviewCount: 41,
    bio: 'Psichiatra con esperienza ventennale in psicologia della salute. Si occupa di pazienti con dispositivi cardiaci impiantabili, gestendo ansia da ICD, shock elettrici e adattamento post-impianto.',
    languages: ['Italiano', 'Tedesco'],
    pricePerSession: 100,
  },
]

export function getClinician(id: string): Clinician | undefined {
  return mockClinicians.find(c => c.id === id)
}

export function getClinicians(): Clinician[] {
  return mockClinicians
}
