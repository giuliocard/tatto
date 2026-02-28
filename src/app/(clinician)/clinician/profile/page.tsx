'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Card } from '@/components/molecules'
import { Avatar, Button, Input, Badge } from '@/components/atoms'
import { Save, Camera } from 'lucide-react'

export default function ClinicianProfilePage() {
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Il Mio Profilo</h1>

      <Card glass padding="lg">
        <div className="flex items-center gap-4 mb-8">
          <div className="relative">
            <Avatar src={user?.avatar} alt={user?.name || ''} size="xl" />
            <button className="absolute bottom-0 right-0 p-1.5 bg-primary-600 text-white rounded-full hover:bg-primary-700">
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-neutral-900 font-lora">{user?.name}</h2>
            <p className="text-sm text-primary-600">Psicoterapeuta Psicoanalitica</p>
            <div className="flex gap-2 mt-2">
              <Badge variant="success">Verificato</Badge>
              <Badge variant="info">Pro</Badge>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Nome" defaultValue="Giulia" />
            <Input label="Cognome" defaultValue="Bianchi" />
          </div>
          <Input label="Email" type="email" defaultValue={user?.email} />
          <Input label="Telefono" type="tel" defaultValue="+39 02 1234567" />
          <Input label="Specializzazione" defaultValue="Psicoterapia Psicoanalitica" />
          <Input label="Sede" defaultValue="Milano" />

          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-1.5">Bio</label>
            <textarea
              defaultValue="Specializzata nel supporto psicologico a pazienti con amputazioni e protesi. Approccio integrato che unisce psicoterapia psicoanalitica e tecniche corporee."
              className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[100px]"
            />
          </div>

          <Input label="Prezzo per seduta (€)" type="number" defaultValue="80" />

          <Button fullWidth onClick={() => setSaved(true)}>
            <Save className="h-4 w-4 mr-2" />{saved ? 'Profilo Salvato!' : 'Salva Modifiche'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
