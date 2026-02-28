'use client'

import { getInvoices } from '@/lib/mock-data/invoices'
import { InvoiceCard } from '@/components/features/payments'
import { StatCard } from '@/components/molecules'
import { TabBar } from '@/components/molecules'
import { Button } from '@/components/atoms'
import { CreditCard, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function PaymentsPage() {
  const [tab, setTab] = useState('all')
  const invoices = getInvoices('pt-001')
  const filtered = tab === 'all' ? invoices : invoices.filter(i => i.status === tab)
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0)
  const pending = invoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amount, 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 font-lora">Pagamenti</h1>
          <p className="text-neutral-500 mt-1">Gestisci i tuoi pagamenti e le fatture</p>
        </div>
        <Link href="/payments/methods">
          <Button variant="outline" size="sm"><CreditCard className="h-4 w-4 mr-2" />Metodi di Pagamento</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Totale Pagato" value={`€${totalPaid.toFixed(0)}`} />
        <StatCard label="In Attesa" value={`€${pending.toFixed(0)}`} />
        <StatCard label="Fatture Totali" value={invoices.length} />
      </div>

      <TabBar
        tabs={[
          { id: 'all', label: 'Tutte' },
          { id: 'paid', label: 'Pagate' },
          { id: 'pending', label: 'In Attesa' },
        ]}
        activeTab={tab}
        onChange={setTab}
        className="mb-6"
      />

      <div className="space-y-3">
        {filtered.map(invoice => (
          <InvoiceCard key={invoice.id} invoice={invoice} />
        ))}
      </div>
    </div>
  )
}
