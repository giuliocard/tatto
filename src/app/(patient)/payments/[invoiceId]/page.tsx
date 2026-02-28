'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { getInvoice } from '@/lib/mock-data/invoices'
import { getClinician } from '@/lib/mock-data/clinicians'
import { Card } from '@/components/molecules'
import { Badge, Button, Avatar } from '@/components/atoms'
import { ArrowLeft, Download } from 'lucide-react'
import { formatDate, formatCurrency } from '@/lib/utils/format'

const statusMap = {
  paid: { label: 'Pagata', variant: 'success' as const },
  pending: { label: 'In attesa', variant: 'warning' as const },
  overdue: { label: 'Scaduta', variant: 'error' as const },
}

export default function InvoiceDetailPage({ params }: { params: Promise<{ invoiceId: string }> }) {
  const { invoiceId } = use(params)
  const invoice = getInvoice(invoiceId)
  const router = useRouter()

  if (!invoice) return <div className="text-center py-20 text-neutral-500">Fattura non trovata</div>

  const clinician = getClinician(invoice.clinicianId)
  const status = statusMap[invoice.status]

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-6">
        <ArrowLeft className="h-4 w-4" /> Torna ai pagamenti
      </button>

      <Card glass padding="lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-neutral-900 font-lora">Fattura</h1>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 p-4 bg-neutral-50 rounded-md">
            <div>
              <p className="text-xs text-neutral-500">Numero</p>
              <p className="text-sm font-medium text-neutral-900">{invoice.id.toUpperCase()}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Data</p>
              <p className="text-sm font-medium text-neutral-900">{formatDate(invoice.date)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Scadenza</p>
              <p className="text-sm font-medium text-neutral-900">{formatDate(invoice.dueDate)}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Tipo</p>
              <p className="text-sm font-medium text-neutral-900">{invoice.sessionType}</p>
            </div>
          </div>

          {clinician && (
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-md">
              <Avatar src={clinician.avatar} alt={clinician.name} size="sm" />
              <div>
                <p className="text-sm font-medium text-neutral-900">{clinician.name}</p>
                <p className="text-xs text-neutral-500">{clinician.title}</p>
              </div>
            </div>
          )}

          <div className="border-t border-neutral-300/30 pt-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-neutral-500">Importo seduta</span><span className="text-neutral-900">{formatCurrency(invoice.amount)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-neutral-500">Commissione piattaforma (12%)</span><span className="text-neutral-900">{formatCurrency(invoice.fee)}</span></div>
            <div className="flex justify-between text-sm font-bold border-t border-neutral-300/30 pt-2 mt-2"><span className="text-neutral-900">Totale</span><span className="text-neutral-900">{formatCurrency(invoice.amount)}</span></div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Scarica PDF</Button>
          {invoice.status === 'pending' && <Button>Paga Ora</Button>}
        </div>
      </Card>
    </div>
  )
}
