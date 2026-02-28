'use client'

import { useState } from 'react'
import { ImageUploader, ImageResult } from '@/components/features/image-studio'
import { Button, Input } from '@/components/atoms'
import { Spinner } from '@/components/atoms'
import { processImageEdits } from '@/lib/services/gemini'
import { Sparkles } from 'lucide-react'

export default function ImageStudioPage() {
  const [imageData, setImageData] = useState<{ base64: string; mimeType: string } | null>(null)
  const [prompt, setPrompt] = useState('')
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleProcess = async () => {
    if (!imageData || !prompt) return
    setProcessing(true)
    setError(null)

    try {
      const result = await processImageEdits(imageData.base64, prompt, imageData.mimeType)
      if (result) {
        setResultUrl(result)
      } else {
        setError('Elaborazione non riuscita. Assicurati che la chiave API Gemini sia configurata.')
      }
    } catch {
      setError('Si è verificato un errore durante l\'elaborazione.')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!resultUrl) return
    const link = document.createElement('a')
    link.href = resultUrl
    link.download = 'tatto-image-result.png'
    link.click()
  }

  const handleReset = () => {
    setResultUrl(null)
    setImageData(null)
    setPrompt('')
    setError(null)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900 font-lora flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary-600" />
          Image Studio
        </h1>
        <p className="text-neutral-500 mt-1">Modifica le tue immagini con l&apos;intelligenza artificiale</p>
      </div>

      {resultUrl ? (
        <ImageResult imageUrl={resultUrl} onDownload={handleDownload} onNewEdit={handleReset} />
      ) : (
        <div className="space-y-6">
          <ImageUploader onImageSelect={(base64, mimeType) => setImageData({ base64, mimeType })} />

          {imageData && (
            <div className="glass-card rounded-lg border border-white/20 p-6">
              <label className="block text-sm font-medium text-neutral-900 mb-2">Descrivi la modifica</label>
              <div className="flex gap-3">
                <Input
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="Es: Aggiungi uno sfondo naturale rilassante"
                  className="flex-1"
                />
                <Button onClick={handleProcess} disabled={!prompt || processing}>
                  {processing ? <Spinner size="sm" /> : <><Sparkles className="h-4 w-4 mr-2" />Genera</>}
                </Button>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-error-50 border border-error-600/20 rounded-md">
              <p className="text-sm text-error-600">{error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
