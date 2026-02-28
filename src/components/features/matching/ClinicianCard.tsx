import { cn } from '@/lib/utils/cn'
import { Avatar, Badge, Button } from '@/components/atoms'
import { Star, MapPin } from 'lucide-react'
import { Clinician } from '@/types/clinician'
import Link from 'next/link'

interface ClinicianCardProps {
  clinician: Clinician
  className?: string
}

export default function ClinicianCard({ clinician, className }: ClinicianCardProps) {
  return (
    <div className={cn('glass-card rounded-lg border border-white/20 p-6', className)}>
      <div className="flex items-start gap-4">
        <Avatar src={clinician.avatar} alt={clinician.name} size="lg" />
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-neutral-900 font-lora">{clinician.name}</h3>
          <p className="text-sm text-primary-600">{clinician.title}</p>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-warm-600 fill-warm-600" />
              <span className="text-sm font-medium text-neutral-900">{clinician.rating}</span>
              <span className="text-sm text-neutral-500">({clinician.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-neutral-500">
              <MapPin className="h-3.5 w-3.5" />
              <span className="text-sm">{clinician.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {clinician.expertise.map(exp => (
          <Badge key={exp} variant="info">{exp}</Badge>
        ))}
      </div>

      <p className="mt-4 text-sm text-neutral-500 line-clamp-2">{clinician.bio}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-bold text-neutral-900">€{clinician.pricePerSession}<span className="text-sm font-normal text-neutral-500">/seduta</span></span>
        <Link href={`/matching/${clinician.id}`}>
          <Button size="sm">Vedi Profilo</Button>
        </Link>
      </div>
    </div>
  )
}
