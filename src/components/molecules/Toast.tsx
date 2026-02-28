'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react'

interface ToastProps {
  message: string
  type?: 'success' | 'warning' | 'error' | 'info'
  onClose: () => void
  duration?: number
}

const icons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
}

const styles = {
  success: 'bg-success-50 border-success-600 text-success-600',
  warning: 'bg-warning-50 border-warning-600 text-warning-600',
  error: 'bg-error-50 border-error-600 text-error-600',
  info: 'bg-info-50 border-info-600 text-info-600',
}

export default function Toast({ message, type = 'info', onClose, duration = 4000 }: ToastProps) {
  const [visible, setVisible] = useState(true)
  const Icon = icons[type]

  useEffect(() => {
    const timer = setTimeout(() => { setVisible(false); setTimeout(onClose, 300) }, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        'fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-md border-l-4 shadow-lg transition-all duration-300',
        styles[type],
        visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      )}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <p className="text-sm font-medium">{message}</p>
      <button onClick={() => { setVisible(false); setTimeout(onClose, 300) }} className="ml-2 opacity-60 hover:opacity-100"><X className="h-4 w-4" /></button>
    </div>
  )
}
