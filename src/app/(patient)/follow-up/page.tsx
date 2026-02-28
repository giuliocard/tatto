'use client'

import { useRouter } from 'next/navigation'
import { Card } from '@/components/molecules'
import { Button, Badge } from '@/components/atoms'
import { Phone, Video, Calendar, MessageSquare, CheckCircle } from 'lucide-react'

export default function FollowUpPage() {
  const router = useRouter()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Follow-up</h1>
        <p className="text-neutral-500 mt-1">Verifica dei progressi tra una seduta e l&apos;altra</p>
      </div>

      <div className="space-y-4">
        <Card glass>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary-100 rounded-lg">
              <Phone className="h-5 w-5 text-primary-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-neutral-900">Follow-up Telefonico</h3>
                <Badge variant="info">Programmato</Badge>
              </div>
              <p className="text-sm text-neutral-500 mt-1">14 Marzo 2026 alle 15:00</p>
              <p className="text-sm text-neutral-500 mt-2">Breve chiamata di verifica con Dr.ssa Bianchi per monitorare i progressi settimanali.</p>
            </div>
          </div>
        </Card>

        <Card glass>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-success-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-success-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-neutral-900">Questionario Settimanale</h3>
                <Badge variant="success">Completato</Badge>
              </div>
              <p className="text-sm text-neutral-500 mt-1">Completato il 25 Feb 2026</p>
              <p className="text-sm text-neutral-500 mt-2">Check-in settimanale su umore, sonno e gestione del dolore.</p>
            </div>
          </div>
        </Card>

        <Card glass>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-info-50 rounded-lg">
              <Video className="h-5 w-5 text-info-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-neutral-900">Video Check-in</h3>
                <Badge variant="warning">In attesa</Badge>
              </div>
              <p className="text-sm text-neutral-500 mt-1">Da programmare</p>
              <p className="text-sm text-neutral-500 mt-2">Breve sessione video per valutare lo stato emotivo e l&apos;adattamento alla protesi.</p>
              <Button size="sm" className="mt-3" onClick={() => router.push('/calendar')}>
                <Calendar className="h-4 w-4 mr-2" />Programma
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-8">
        <Button variant="outline" onClick={() => router.push('/messages')} fullWidth>
          <MessageSquare className="h-4 w-4 mr-2" />
          Contatta il tuo Clinico
        </Button>
      </div>
    </div>
  )
}
