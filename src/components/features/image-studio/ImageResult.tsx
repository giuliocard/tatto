import Image from 'next/image'
import { Button } from '@/components/atoms'
import { Download } from 'lucide-react'

interface ImageResultProps {
  imageUrl: string
  onDownload: () => void
  onNewEdit: () => void
}

export default function ImageResult({ imageUrl, onDownload, onNewEdit }: ImageResultProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg overflow-hidden border border-neutral-300">
        <Image src={imageUrl} alt="Risultato" width={600} height={400} className="w-full h-auto object-contain max-h-[400px]" unoptimized />
      </div>
      <div className="flex gap-3 justify-center">
        <Button variant="outline" onClick={onDownload}>
          <Download className="h-4 w-4 mr-2" />
          Scarica
        </Button>
        <Button onClick={onNewEdit}>Nuova Modifica</Button>
      </div>
    </div>
  )
}
