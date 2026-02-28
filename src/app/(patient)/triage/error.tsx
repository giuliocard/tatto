'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ErrorState } from '@/components/states'
import { Button } from '@/components/atoms'

export default function TriageError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const router = useRouter()

  useEffect(() => {
    console.error('Triage error:', error)
  }, [error])

  const handleRestart = () => {
    // Clear any stored triage state
    try {
      sessionStorage.removeItem('triage-result')
    } catch {
      // sessionStorage may not be available
    }
    reset()
    router.push('/triage')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <ErrorState
        title="Errore durante il questionario"
        message={error.message || 'Si è verificato un problema durante la compilazione. Puoi ricominciare il questionario.'}
      />
      <div className="flex gap-3 mt-6">
        <Button variant="outline" onClick={reset} size="sm">
          Riprova
        </Button>
        <Button onClick={handleRestart} size="sm">
          Ricomincia
        </Button>
      </div>
    </div>
  )
}
