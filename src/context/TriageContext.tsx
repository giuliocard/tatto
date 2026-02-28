'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { TriageAnswer, TriageResult } from '@/types/patient'

interface TriageContextType {
  answers: TriageAnswer[]
  result: TriageResult | null
  currentQuestion: number
  setAnswer: (questionId: string, value: number) => void
  setResult: (result: TriageResult) => void
  setCurrentQuestion: (index: number) => void
  reset: () => void
}

const TriageContext = createContext<TriageContextType | undefined>(undefined)

export function TriageProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<TriageAnswer[]>([])
  const [result, setResult] = useState<TriageResult | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const setAnswer = (questionId: string, value: number) => {
    setAnswers(prev => {
      const existing = prev.findIndex(a => a.questionId === questionId)
      if (existing >= 0) {
        const next = [...prev]
        next[existing] = { questionId, value }
        return next
      }
      return [...prev, { questionId, value }]
    })
  }

  const reset = () => {
    setAnswers([])
    setResult(null)
    setCurrentQuestion(0)
  }

  return (
    <TriageContext.Provider value={{ answers, result, currentQuestion, setAnswer, setResult, setCurrentQuestion, reset }}>
      {children}
    </TriageContext.Provider>
  )
}

export function useTriage() {
  const context = useContext(TriageContext)
  if (!context) throw new Error('useTriage must be used within TriageProvider')
  return context
}
