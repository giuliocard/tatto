'use client'

import { useState } from 'react'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Button } from '@/components/atoms'
import { cn } from '@/lib/utils/cn'

interface PaymentFormProps {
  amount: number
  onSuccess: () => void
  onError?: (error: string) => void
}

export default function PaymentForm({ amount, onSuccess, onError }: PaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [processing, setProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setProcessing(true)
    // Mock payment - in production, create PaymentIntent on server
    setTimeout(() => {
      setProcessing(false)
      onSuccess()
    }, 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border border-neutral-300 rounded-md bg-white">
        <CardElement options={{
          style: {
            base: { fontSize: '16px', color: '#1A2B2B', '::placeholder': { color: '#6B7F7F' } },
            invalid: { color: '#C0392B' },
          }
        }} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-neutral-900">Totale: €{amount.toFixed(2)}</span>
        <Button type="submit" loading={processing} disabled={!stripe}>
          {processing ? 'Elaborazione...' : 'Paga Ora'}
        </Button>
      </div>
    </form>
  )
}
