'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PBP_Q_ITEMS, LIKERT_OPTIONS } from '@/lib/mock-data/pbp-q'
import { Button, Progress, Radio } from '@/components/atoms'
import { Card } from '@/components/molecules'
import { ClipboardCheck, ArrowRight, ArrowLeft } from 'lucide-react'

export default function AssessmentPage() {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()
  const questions = PBP_Q_ITEMS
  const question = questions[currentQ]
  const progress = ((currentQ + 1) / questions.length) * 100

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="inline-flex p-4 bg-success-50 rounded-full mb-6">
          <ClipboardCheck className="h-10 w-10 text-success-600" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-2">Valutazione Completata</h1>
        <p className="text-neutral-500 mb-8">I risultati sono stati inviati al tuo clinico per la revisione. Riceverai un feedback nella prossima seduta.</p>
        <Button onClick={() => router.push('/dashboard')}>Torna alla Dashboard</Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
          <ClipboardCheck className="h-6 w-6 text-primary-600" />
          Valutazione Intermedia
        </h1>
        <p className="text-neutral-500 mt-1">Compila nuovamente il questionario PBP-Q per monitorare i tuoi progressi</p>
      </div>

      <Progress value={progress} className="mb-6" />

      <Card glass padding="lg">
        <span className="text-xs font-medium text-primary-600 uppercase tracking-wider">{question.factorLabel}</span>
        <p className="text-sm text-neutral-500 mt-1 mb-4">Domanda {currentQ + 1} di {questions.length}</p>
        <h3 className="text-xl font-semibold text-neutral-900 font-lora mb-6">{question.text}</h3>
        <div className="space-y-3">
          {LIKERT_OPTIONS.map(opt => (
            <Radio
              key={opt.value}
              name={`assessment-${question.id}`}
              value={opt.value}
              label={opt.label}
              checked={answers[question.id] === opt.value}
              onChange={() => setAnswers(prev => ({ ...prev, [question.id]: opt.value }))}
              className={`p-3 rounded-md border transition-colors ${answers[question.id] === opt.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-300/50 hover:border-primary-500'}`}
            />
          ))}
        </div>
      </Card>

      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={() => setCurrentQ(prev => prev - 1)} disabled={currentQ === 0}>
          <ArrowLeft className="h-4 w-4 mr-2" />Precedente
        </Button>
        <Button
          onClick={() => {
            if (currentQ < questions.length - 1) setCurrentQ(prev => prev + 1)
            else setSubmitted(true)
          }}
          disabled={!answers[question.id]}
        >
          {currentQ < questions.length - 1 ? <>Successiva <ArrowRight className="h-4 w-4 ml-2" /></> : 'Invia Valutazione'}
        </Button>
      </div>
    </div>
  )
}
