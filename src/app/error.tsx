'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ErrorState } from '@/components/states'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('App error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 px-4">
      <ErrorState
        title="Si è verificato un errore"
        message={error.message || 'Qualcosa è andato storto. Riprova più tardi.'}
        onRetry={reset}
      />
      <Link
        href="/landing"
        className="mt-4 text-sm text-primary-600 hover:text-primary-700 underline underline-offset-2"
      >
        Torna alla home
      </Link>
    </div>
  )
}
