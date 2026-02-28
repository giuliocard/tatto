import { format, formatDistanceToNow, isToday, isYesterday } from 'date-fns'
import { it } from 'date-fns/locale'

export function formatDate(date: string | Date) {
  return format(new Date(date), 'd MMMM yyyy', { locale: it })
}

export function formatTime(date: string | Date) {
  return format(new Date(date), 'HH:mm')
}

export function formatRelative(date: string | Date) {
  const d = new Date(date)
  if (isToday(d)) return 'Oggi'
  if (isYesterday(d)) return 'Ieri'
  return formatDistanceToNow(d, { addSuffix: true, locale: it })
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(amount)
}
