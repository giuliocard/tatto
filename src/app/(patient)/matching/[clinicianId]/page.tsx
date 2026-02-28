'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Avatar, Badge, Button } from '@/components/atoms'
import { Card } from '@/components/molecules'
import { Star, MapPin, Clock, Globe, ArrowLeft } from 'lucide-react'

export default function ClinicianDetailPage({ params }: { params: Promise<{ clinicianId: string }> }) {
  const { clinicianId } = use(params)
  const clinician = getClinician(clinicianId)
  const router = useRouter()

  if (!clinician) {
    return <div className="text-center py-20 text-neutral-500">Clinico non trovato</div>
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Torna alla lista
      </button>

      <Card glass padding="lg">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <Avatar src={clinician.avatar} alt={clinician.name} size="xl" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-neutral-900 font-lora">{clinician.name}</h1>
            <p className="text-primary-600 font-medium">{clinician.title}</p>

            <div className="flex flex-wrap items-center gap-4 mt-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-warm-600 fill-warm-600" />
                <span className="text-sm font-medium">{clinician.rating}</span>
                <span className="text-sm text-neutral-500">({clinician.reviewCount} recensioni)</span>
              </div>
              <div className="flex items-center gap-1 text-neutral-500">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{clinician.location}</span>
              </div>
              <div className="flex items-center gap-1 text-neutral-500">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{clinician.availability}</span>
              </div>
              <div className="flex items-center gap-1 text-neutral-500">
                <Globe className="h-4 w-4" />
                <span className="text-sm">{clinician.languages.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {clinician.expertise.map(exp => (
            <Badge key={exp} variant="info">{exp}</Badge>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-neutral-900 mb-2">Chi sono</h3>
          <p className="text-sm text-neutral-500 leading-relaxed">{clinician.bio}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-neutral-900 mb-2">Approccio</h3>
          <p className="text-sm text-neutral-500">{clinician.approach}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-neutral-900 mb-2">Modalità</h3>
          <p className="text-sm text-neutral-500">{clinician.modality}</p>
        </div>

        <div className="mt-8 flex items-center justify-between p-4 bg-primary-50 rounded-lg">
          <div>
            <p className="text-sm text-neutral-500">Costo per seduta</p>
            <p className="text-2xl font-bold text-neutral-900">€{clinician.pricePerSession}</p>
          </div>
          <Button size="lg" onClick={() => router.push('/intake')}>Prenota Colloquio</Button>
        </div>
      </Card>
    </div>
  )
}
