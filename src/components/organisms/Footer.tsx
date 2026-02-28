import Link from 'next/link'
import ButterflyIcon from '@/components/brand/ButterflyIcon'

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ButterflyIcon className="w-8 h-8" color="#E8F4F4" />
              <span className="text-lg font-bold text-white font-lora">Tatto</span>
            </div>
            <p className="text-sm text-white/60">Piattaforma clinica per il monitoraggio psicologico integrato di pazienti con protesi e device cardiaci.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Piattaforma</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="/landing" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Accedi</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Registrati</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Risorse</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><span className="cursor-default">FAQ</span></li>
              <li><span className="cursor-default">Privacy Policy</span></li>
              <li><span className="cursor-default">Termini di Servizio</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Contatti</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>info@tatto.health</li>
              <li>Milano, Italia</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          &copy; 2026 Tatto SRL. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  )
}
