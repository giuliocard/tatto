import StatCard from '@/components/molecules/StatCard'
import { AdminKPI } from '@/types/admin'

interface KPIGridProps {
  kpis: AdminKPI[]
  className?: string
}

export default function KPIGrid({ kpis, className }: KPIGridProps) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ${className || ''}`}>
      {kpis.map((kpi, i) => (
        <StatCard key={i} label={kpi.label} value={kpi.value} change={kpi.change} changeLabel={kpi.changeLabel} />
      ))}
    </div>
  )
}
