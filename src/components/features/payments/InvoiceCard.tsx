import { cn } from '@/lib/utils/cn'
import { Badge } from '@/components/atoms'
import { formatDate, formatCurrency } from '@/lib/utils/format'
import { Invoice } from '@/types/payment'
import { FileText } from 'lucide-react'
import Link from 'next/link'

interface InvoiceCardProps {
  invoice: Invoice
  className?: string
}

const statusMap = {
  paid: { label: 'Pagata', variant: 'success' as const },
  pending: { label: 'In attesa', variant: 'warning' as const },
  overdue: { label: 'Scaduta', variant: 'error' as const },
}

export default function InvoiceCard({ invoice, className }: InvoiceCardProps) {
  const status = statusMap[invoice.status]

  return (
    <Link href={`/payments/${invoice.id}`}>
      <div className={cn('glass-card rounded-lg border border-white/20 p-4 hover:shadow-md transition-shadow cursor-pointer', className)}>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary-50 rounded-md">
            <FileText className="h-5 w-5 text-primary-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-900">{invoice.description}</p>
                <p className="text-sm text-neutral-500">{formatDate(invoice.date)}</p>
              </div>
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
            <p className="mt-2 text-lg font-bold text-neutral-900">{formatCurrency(invoice.amount)}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
