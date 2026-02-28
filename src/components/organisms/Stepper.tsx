import { cn } from '@/lib/utils/cn'
import { Check } from 'lucide-react'

interface Step {
  label: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export default function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn('flex items-center', className)}>
      {steps.map((step, i) => (
        <div key={i} className="flex items-center flex-1 last:flex-initial">
          <div className="flex flex-col items-center">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
              i < currentStep ? 'bg-primary-600 text-white' : i === currentStep ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-600' : 'bg-neutral-50 text-neutral-500'
            )}>
              {i < currentStep ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn('mt-2 text-xs text-center', i <= currentStep ? 'text-neutral-900 font-medium' : 'text-neutral-500')}>{step.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={cn('flex-1 h-0.5 mx-3 mt-[-16px]', i < currentStep ? 'bg-primary-600' : 'bg-neutral-300')} />
          )}
        </div>
      ))}
    </div>
  )
}
