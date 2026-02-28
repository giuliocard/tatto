import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-600 font-lora">404</h1>
        <p className="mt-4 text-xl text-neutral-500">Pagina non trovata</p>
        <Link href="/landing" className="mt-8 inline-block px-6 py-3 bg-cta-primary text-white rounded-md hover:bg-cta-hover transition-colors">
          Torna alla Home
        </Link>
      </div>
    </div>
  )
}
