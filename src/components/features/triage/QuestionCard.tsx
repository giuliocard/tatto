'use client'

import { cn } from '@/lib/utils/cn'
import { PBPQuestion, LIKERT_OPTIONS } from '@/lib/mock-data/pbp-q'
import { Radio } from '@/components/atoms'

interface QuestionCardProps {
  question: PBPQuestion
  questionNumber: number
  totalQuestions: number
  selectedValue: number | null
  onSelect: (value: number) => void
}

export default function QuestionCard({ question, questionNumber, totalQuestions, selectedValue, onSelect }: QuestionCardProps) {
  return (
    <div className="glass-card rounded-lg border border-white/20 p-8 max-w-lg mx-auto">
      <div className="mb-6">
        <span className="text-xs font-medium text-primary-600 uppercase tracking-wider">{question.factorLabel}</span>
        <p className="text-sm text-neutral-500 mt-1">Domanda {questionNumber} di {totalQuestions}</p>
      </div>
      <h3 className="text-xl font-semibold text-neutral-900 font-lora mb-8">{question.text}</h3>
      <div className="space-y-3">
        {LIKERT_OPTIONS.map(opt => (
          <Radio
            key={opt.value}
            name={`question-${question.id}`}
            value={opt.value}
            label={opt.label}
            checked={selectedValue === opt.value}
            onChange={() => onSelect(opt.value)}
            className={cn(
              'p-3 rounded-md border transition-colors',
              selectedValue === opt.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-300/50 hover:border-primary-500'
            )}
          />
        ))}
      </div>
    </div>
  )
}
