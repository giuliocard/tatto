'use client'

import Link from 'next/link'
import ButterflyIcon from '@/components/brand/ButterflyIcon'
import { Button } from '@/components/atoms'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/landing" className="flex items-center gap-2">
          <ButterflyIcon className="w-8 h-8" />
          <span className="text-lg font-bold text-primary-900 font-lora">Tatto</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">Accedi</Button>
          </Link>
          <Link href="/register">
            <Button size="sm">Registrati</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
