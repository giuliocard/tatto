'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global error:', error)
  }, [error])

  return (
    <html lang="it">
      <body>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            backgroundColor: '#fafafa',
            padding: '1rem',
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: '#fef2f2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h1
            style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: '#171717',
              margin: '0 0 8px 0',
            }}
          >
            Si è verificato un errore
          </h1>
          <p
            style={{
              fontSize: '0.875rem',
              color: '#737373',
              margin: '0 0 24px 0',
              maxWidth: 400,
              textAlign: 'center',
            }}
          >
            Un errore critico ha impedito il caricamento dell&apos;applicazione.
          </p>
          <button
            onClick={reset}
            style={{
              padding: '10px 24px',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#ffffff',
              backgroundColor: '#4f46e5',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseOver={(e) => {
              ;(e.target as HTMLButtonElement).style.backgroundColor = '#4338ca'
            }}
            onMouseOut={(e) => {
              ;(e.target as HTMLButtonElement).style.backgroundColor = '#4f46e5'
            }}
          >
            Riprova
          </button>
        </div>
      </body>
    </html>
  )
}
