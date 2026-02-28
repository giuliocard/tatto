import ButterflyIcon from '@/components/brand/ButterflyIcon'
import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-primary-50 px-4 py-8">
      <Link href="/landing" className="flex items-center gap-2 mb-8">
        <ButterflyIcon className="w-10 h-10" />
        <span className="text-2xl font-bold text-primary-900 font-lora">Tatto</span>
      </Link>
      <main id="main-content" className="w-full max-w-md">
        {children}
      </main>
    </div>
  )
}
