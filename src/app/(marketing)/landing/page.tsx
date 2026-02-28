import Link from 'next/link'
import { Button } from '@/components/atoms'
import ButterflyIcon from '@/components/brand/ButterflyIcon'
import { Heart, Shield, Brain, Users, ArrowRight, CheckCircle } from 'lucide-react'

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-warm-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <ButterflyIcon className="w-16 h-16" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 font-lora leading-tight">
              Il supporto psicologico che
              <span className="text-primary-600"> accompagna</span> il tuo percorso
            </h1>
            <p className="mt-6 text-lg text-neutral-500 max-w-2xl mx-auto">
              Tatto è la piattaforma clinica per il monitoraggio psicologico integrato di pazienti con protesi d&apos;arto e device cardiaci impiantabili.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg">
                  Inizia il Percorso
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg">Accedi</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 font-lora">Perché Tatto</h2>
            <p className="mt-4 text-neutral-500 max-w-2xl mx-auto">Una piattaforma pensata per il benessere psicologico dei pazienti, con strumenti validati scientificamente.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Brain, title: 'AI-Powered', desc: 'Questionario PBP-Q analizzato con intelligenza artificiale per una valutazione accurata.' },
              { icon: Users, title: 'Matching Clinico', desc: 'Algoritmo di abbinamento per trovare il professionista più adatto alle tue esigenze.' },
              { icon: Heart, title: 'Percorso Personalizzato', desc: 'Piano terapeutico su misura con monitoraggio continuo dei progressi.' },
              { icon: Shield, title: 'Privacy e Sicurezza', desc: 'Dati protetti con crittografia end-to-end e conformità GDPR.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-lg border border-white/20 p-6 text-center">
                <div className="inline-flex p-3 bg-primary-50 rounded-lg mb-4">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h3>
                <p className="mt-2 text-sm text-neutral-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 font-lora">Come Funziona</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Triage PBP-Q', desc: 'Compila il questionario validato per valutare il tuo profilo psicologico in relazione alla protesi o al device cardiaco.' },
              { step: '02', title: 'Matching', desc: 'Il nostro algoritmo ti abbina al clinico più adatto in base al tuo profilo, alla specializzazione e alla disponibilità.' },
              { step: '03', title: 'Percorso Clinico', desc: 'Inizia il percorso con sedute regolari, monitoraggio dei progressi e supporto continuo attraverso la piattaforma.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-600 text-white text-xl font-bold mb-4">{step}</div>
                <h3 className="text-lg font-semibold text-neutral-900 font-lora">{title}</h3>
                <p className="mt-2 text-sm text-neutral-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white font-lora">Inizia il tuo percorso oggi</h2>
          <p className="mt-4 text-white/70">Unisciti a centinaia di pazienti che hanno già trovato il supporto psicologico di cui avevano bisogno.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary">
                Registrati Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/60">
            {['Registrazione gratuita', 'Nessun impegno', 'GDPR compliant'].map(t => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success-600" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
