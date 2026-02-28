'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PBP_Q_ITEMS, LIKERT_OPTIONS } from '@/lib/mock-data/pbp-q'
import { QuestionCard } from '@/components/features/triage'
import { Button, Progress } from '@/components/atoms'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ButterflyIcon from '@/components/brand/ButterflyIcon'

export default function TriagePage() {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const questions = PBP_Q_ITEMS
  const question = questions[currentQ]
  const progress = ((currentQ + 1) / questions.length) * 100

  const handleSelect = (value: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: value }))
  }

  const handleNext = async () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1)
    } else {
      setLoading(true)
      // Calculate mock scores
      const pwIds = ['33', '31', '32', '41', '2']
      const irIds = ['13', '7', '30']
      const asIds = ['35', '38', '44']

      const avg = (ids: string[]) => {
        const vals = ids.map(id => answers[id] || 3)
        return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 20)
      }

      const pw = avg(pwIds)
      const ir = avg(irIds)
      const as_ = avg(asIds)
      const overall = Math.round((pw + ir + as_) / 3)

      // Store in sessionStorage for results page
      const result = {
        result: overall > 40 ? 'PERTINENT' : 'NOT_PERTINENT',
        explanation: overall > 40
          ? 'Il profilo indica una condizione compatibile con un percorso di supporto psicologico tramite la piattaforma Tatto. Si consiglia di procedere con il matching clinico.'
          : 'Il profilo suggerisce che potrebbe essere più appropriato un percorso di supporto esterno alla piattaforma. Si consiglia di consultare il medico curante.',
        scores: { pw, ir, as: as_, overall },
      }
      sessionStorage.setItem('triage-result', JSON.stringify(result))
      router.push('/triage/results')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <ButterflyIcon className="w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 font-lora">Questionario PBP-Q</h1>
          <p className="text-sm text-neutral-500">Perceived Body-Part Quality of Life</p>
        </div>
      </div>

      <Progress value={progress} className="mb-8" />

      <QuestionCard
        question={question}
        questionNumber={currentQ + 1}
        totalQuestions={questions.length}
        selectedValue={answers[question.id] ?? null}
        onSelect={handleSelect}
      />

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={() => setCurrentQ(prev => prev - 1)}
          disabled={currentQ === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Precedente
        </Button>
        <Button
          onClick={handleNext}
          disabled={!answers[question.id]}
          loading={loading}
        >
          {currentQ < questions.length - 1 ? (
            <>Successiva <ArrowRight className="h-4 w-4 ml-2" /></>
          ) : (
            'Completa Questionario'
          )}
        </Button>
      </div>
    </div>
  )
}
