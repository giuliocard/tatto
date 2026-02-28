'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { Search } from 'lucide-react'

interface SearchBarProps {
  placeholder?: string
  onSearch: (query: string) => void
  className?: string
}

export default function SearchBar({ placeholder = 'Cerca...', onSearch, className }: SearchBarProps) {
  const [query, setQuery] = useState('')

  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
      <input
        type="text"
        value={query}
        onChange={e => { setQuery(e.target.value); onSearch(e.target.value) }}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      />
    </div>
  )
}
