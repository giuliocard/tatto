'use client'

import { Elements } from '@stripe/react-stripe-js'
import stripePromise from '@/lib/utils/stripe'

interface StripeWrapperProps {
  children: React.ReactNode
}

export default function StripeWrapper({ children }: StripeWrapperProps) {
  return (
    <Elements stripe={stripePromise} options={{ appearance: { theme: 'stripe', variables: { colorPrimary: '#3A7575', borderRadius: '8px' } } }}>
      {children}
    </Elements>
  )
}
