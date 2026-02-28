'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { getPaymentMethods } from '@/lib/mock-data/invoices'
import { Card } from '@/components/molecules'
import { Button, Badge } from '@/components/atoms'
import { StripeWrapper, PaymentForm } from '@/components/features/payments'
import { CreditCard, Plus, ArrowLeft, Trash2 } from 'lucide-react'

export default function PaymentMethodsPage() {
  const [showAdd, setShowAdd] = useState(false)
  const methods = getPaymentMethods()
  const router = useRouter()

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Torna ai pagamenti
      </button>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora">Metodi di Pagamento</h1>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="h-4 w-4 mr-2" />{showAdd ? 'Annulla' : 'Aggiungi'}
        </Button>
      </div>

      {showAdd && (
        <Card glass className="mb-6">
          <h2 className="text-lg font-semibold text-neutral-900 font-lora mb-4">Aggiungi Carta</h2>
          <StripeWrapper>
            <PaymentForm amount={0} onSuccess={() => setShowAdd(false)} />
          </StripeWrapper>
        </Card>
      )}

      <div className="space-y-3">
        {methods.map(method => (
          <Card key={method.id} glass>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-50 rounded-md">
                <CreditCard className="h-5 w-5 text-primary-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-900">{method.brand} •••• {method.last4}</p>
                <p className="text-xs text-neutral-500">Scade {method.expiryMonth}/{method.expiryYear}</p>
              </div>
              {method.isDefault && <Badge variant="success">Predefinita</Badge>}
              <button className="p-2 text-neutral-500 hover:text-error-600 rounded-md hover:bg-error-50">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
