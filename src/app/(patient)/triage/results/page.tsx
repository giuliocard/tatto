'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ResultCard } from '@/components/features/triage'
import { Loading } from '@/components/states'
import { TriageResult } from '@/types/patient'

export default function TriageResultsPage() {
  const [result, setResult] = useState<TriageResult | null>(null)
  const router = useRouter()

  useEffect(() => {
    const stored = sessionStorage.getItem('triage-result')
    if (stored) {
      setResult(JSON.parse(stored))
    } else {
      router.push('/triage')
    }
  }, [router])

  if (!result) return <Loading message="Elaborazione risultati..." />

  return (
    <div className="max-w-2xl mx-auto py-8">
      <ResultCard
        result={result}
        onContinue={() => {
          if (result.result === 'PERTINENT') router.push('/matching')
          else router.push('/dashboard')
        }}
        onRetake={() => router.push('/triage')}
      />
    </div>
  )
}
