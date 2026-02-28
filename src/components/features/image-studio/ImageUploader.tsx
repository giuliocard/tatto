'use client'

import { useState, useRef } from 'react'
import { cn } from '@/lib/utils/cn'
import { Upload, X } from 'lucide-react'
import Image from 'next/image'

interface ImageUploaderProps {
  onImageSelect: (base64: string, mimeType: string) => void
  className?: string
}

export default function ImageUploader({ onImageSelect, className }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setPreview(result)
      const base64 = result.split(',')[1]
      onImageSelect(base64, file.type)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) handleFile(file)
  }

  return (
    <div className={cn('w-full', className)}>
      {preview ? (
        <div className="relative rounded-lg overflow-hidden border border-neutral-300">
          <Image src={preview} alt="Preview" width={600} height={400} className="w-full h-auto object-contain max-h-[400px]" unoptimized />
          <button
            onClick={() => { setPreview(null); if (inputRef.current) inputRef.current.value = '' }}
            className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-neutral-300 rounded-lg cursor-pointer hover:border-primary-500 hover:bg-primary-50/50 transition-colors"
        >
          <Upload className="h-8 w-8 text-neutral-500 mb-3" />
          <p className="text-sm font-medium text-neutral-900">Trascina un&apos;immagine o clicca per caricare</p>
          <p className="text-xs text-neutral-500 mt-1">PNG, JPG fino a 10MB</p>
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => { const file = e.target.files?.[0]; if (file) handleFile(file) }} />
    </div>
  )
}
