import { cn } from '@/lib/utils/cn'
import { CheckCircle, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/atoms'
import { Progress } from '@/components/atoms'
import { TriageResult } from '@/types/patient'

interface ResultCardProps {
  result: TriageResult
  onContinue: () => void
  onRetake?: () => void
}

export default function ResultCard({ result, onContinue, onRetake }: ResultCardProps) {
  const isPertinent = result.result === 'PERTINENT'

  return (
    <div className="glass-card rounded-lg border border-white/20 p-8 max-w-lg mx-auto text-center">
      <div className={cn('inline-flex p-4 rounded-full mb-6', isPertinent ? 'bg-success-50' : 'bg-warning-50')}>
        {isPertinent ? <CheckCircle className="h-10 w-10 text-success-600" /> : <AlertTriangle className="h-10 w-10 text-warning-600" />}
      </div>
      <h2 className="text-2xl font-bold text-neutral-900 font-lora mb-2">
        {isPertinent ? 'Profilo Validato' : 'Suggerimento Esterno'}
      </h2>
      <p className="text-neutral-500 mb-8">{result.explanation}</p>

      <div className="space-y-4 mb-8 text-left">
        <Progress value={result.scores.pw} label="Benessere Psicologico" />
        <Progress value={result.scores.ir} label="Relazioni Interpersonali" />
        <Progress value={result.scores.as} label="Autonomia e Sicurezza" />
        <Progress value={result.scores.overall} label="Punteggio Complessivo" />
      </div>

      <div className="flex gap-3 justify-center">
        {onRetake && <Button variant="outline" onClick={onRetake}>Ripeti Questionario</Button>}
        <Button onClick={onContinue}>{isPertinent ? 'Trova il tuo Clinico' : 'Torna alla Home'}</Button>
      </div>
    </div>
  )
}
