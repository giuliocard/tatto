'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils/cn'
import { ChatBubble } from '@/components/molecules'
import { Button, Input } from '@/components/atoms'
import { Send } from 'lucide-react'
import { ChatMessage } from '@/types/chat'

interface ChatPanelProps {
  messages: ChatMessage[]
  onSend: (content: string) => void
  className?: string
}

export default function ChatPanel({ messages, onSend, className }: ChatPanelProps) {
  const [input, setInput] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    onSend(input.trim())
    setInput('')
  }

  return (
    <div className={cn('flex flex-col h-full', className)}>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
        {messages.map(msg => (
          <ChatBubble key={msg.id} content={msg.content} timestamp={msg.timestamp} isOwn={msg.isOwn} senderName={msg.isOwn ? undefined : msg.senderName} />
        ))}
        <div ref={endRef} />
      </div>
      <div className="p-4 border-t border-neutral-300/30 glass">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Scrivi un messaggio..."
            className="flex-1 px-4 py-2.5 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <Button onClick={handleSend} size="sm" disabled={!input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
