import { cn } from '@/lib/utils/cn'

interface Column<T> {
  key: string
  header: string
  render?: (item: T) => React.ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T) => void
  className?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DataTable<T extends Record<string, any>>({ columns, data, onRowClick, className }: DataTableProps<T>) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-300/30">
            {columns.map(col => (
              <th key={col.key} className={cn('px-4 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider', col.className)}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-300/20">
          {data.map((item, i) => (
            <tr key={i} onClick={() => onRowClick?.(item)} className={cn('transition-colors', onRowClick && 'cursor-pointer hover:bg-neutral-50')}>
              {columns.map(col => (
                <td key={col.key} className={cn('px-4 py-3 text-sm text-neutral-900', col.className)}>
                  {col.render ? col.render(item) : String(item[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
