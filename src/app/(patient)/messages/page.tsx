'use client'

import { useState } from 'react'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { getConversations, getMessages } from '@/lib/mock-data/messages'
import { ChatPanel } from '@/components/organisms'
import { Avatar } from '@/components/atoms'
import { ListItem } from '@/components/molecules'
import { cn } from '@/lib/utils/cn'
import { formatRelative } from '@/lib/utils/format'
import { ArrowLeft } from 'lucide-react'
import { ChatMessage } from '@/types/chat'

export default function MessagesPage() {
  const conversations = getConversations()
  const [activeConv, setActiveConv] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const isMobile = useIsMobile()

  const selectConversation = (id: string) => {
    setActiveConv(id)
    setMessages(getMessages(id))
  }

  const handleSend = (content: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'pt-001',
      senderName: 'Tu',
      content,
      timestamp: new Date().toISOString(),
      isOwn: true,
      read: true,
    }
    setMessages(prev => [...prev, newMsg])
  }

  const showList = !isMobile || !activeConv
  const showChat = !isMobile || !!activeConv

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 font-lora mb-6">Messaggi</h1>
      <div className="glass-card rounded-lg border border-white/20 overflow-hidden" style={{ height: 'calc(100vh - 220px)' }}>
        <div className="flex h-full">
          {/* Conversation list */}
          {showList && (
            <div className={cn('border-r border-neutral-300/30 overflow-y-auto', isMobile ? 'w-full' : 'w-80')}>
              {conversations.map(conv => (
                <div key={conv.id} onClick={() => selectConversation(conv.id)} className={cn('cursor-pointer border-b border-neutral-300/20', activeConv === conv.id && 'bg-primary-50')}>
                  <ListItem
                    title={conv.participantName}
                    subtitle={conv.lastMessage}
                    left={<Avatar src={conv.participantAvatar} alt={conv.participantName} size="sm" />}
                    right={
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs text-neutral-500">{formatRelative(conv.lastMessageTime)}</span>
                        {conv.unreadCount > 0 && (
                          <span className="w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">{conv.unreadCount}</span>
                        )}
                      </div>
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {/* Chat area */}
          {showChat && (
            <div className="flex-1 flex flex-col">
              {activeConv ? (
                <>
                  {isMobile && (
                    <button onClick={() => setActiveConv(null)} className="flex items-center gap-2 p-3 text-sm text-primary-600 border-b border-neutral-300/20">
                      <ArrowLeft className="h-4 w-4" /> Torna alle conversazioni
                    </button>
                  )}
                  <ChatPanel messages={messages} onSend={handleSend} />
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-neutral-500 text-sm">
                  Seleziona una conversazione
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
