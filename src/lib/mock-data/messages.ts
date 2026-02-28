import { ChatMessage, ChatConversation } from '@/types/chat'

export const mockConversations: ChatConversation[] = [
  {
    id: 'conv-001',
    participantName: 'Dr.ssa Giulia Bianchi',
    participantAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Ci vediamo venerdì alle 10:00. Buona giornata!',
    lastMessageTime: '2026-02-27T16:30:00',
    unreadCount: 1,
  },
  {
    id: 'conv-002',
    participantName: 'Supporto Tatto',
    lastMessage: 'Il suo pagamento è stato confermato.',
    lastMessageTime: '2026-02-26T10:15:00',
    unreadCount: 0,
  },
]

export const mockMessages: Record<string, ChatMessage[]> = {
  'conv-001': [
    { id: 'msg-001', senderId: 'cl-001', senderName: 'Dr.ssa Giulia Bianchi', content: 'Buongiorno Laura, come sta oggi?', timestamp: '2026-02-27T09:00:00', isOwn: false, read: true },
    { id: 'msg-002', senderId: 'pt-001', senderName: 'Laura Moretti', content: 'Buongiorno dottoressa! Sto meglio rispetto alla settimana scorsa. Ho seguito i suoi consigli sulla respirazione.', timestamp: '2026-02-27T09:05:00', isOwn: true, read: true },
    { id: 'msg-003', senderId: 'cl-001', senderName: 'Dr.ssa Giulia Bianchi', content: 'Sono contenta di sentirlo. Continuiamo a lavorare su questo percorso nella prossima seduta.', timestamp: '2026-02-27T09:10:00', isOwn: false, read: true },
    { id: 'msg-004', senderId: 'cl-001', senderName: 'Dr.ssa Giulia Bianchi', content: 'Ci vediamo venerdì alle 10:00. Buona giornata!', timestamp: '2026-02-27T16:30:00', isOwn: false, read: false },
  ],
  'conv-002': [
    { id: 'msg-005', senderId: 'system', senderName: 'Supporto Tatto', content: 'Benvenuta su Tatto! Il suo account è stato attivato con successo.', timestamp: '2026-02-25T08:00:00', isOwn: false, read: true },
    { id: 'msg-006', senderId: 'system', senderName: 'Supporto Tatto', content: 'Il suo pagamento è stato confermato.', timestamp: '2026-02-26T10:15:00', isOwn: false, read: true },
  ],
}

export function getConversations(): ChatConversation[] {
  return mockConversations
}

export function getMessages(conversationId: string): ChatMessage[] {
  return mockMessages[conversationId] || []
}
