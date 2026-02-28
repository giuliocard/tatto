import { cn } from '@/lib/utils/cn'
import { formatTime } from '@/lib/utils/format'

interface ChatBubbleProps {
  content: string
  timestamp: string
  isOwn: boolean
  senderName?: string
}

export default function ChatBubble({ content, timestamp, isOwn, senderName }: ChatBubbleProps) {
  return (
    <div className={cn('flex flex-col max-w-[75%]', isOwn ? 'self-end items-end' : 'self-start items-start')}>
      {!isOwn && senderName && <span className="text-xs text-neutral-500 mb-1">{senderName}</span>}
      <div className={cn(
        'px-4 py-2.5 rounded-2xl',
        isOwn ? 'bg-primary-600 text-white rounded-br-sm' : 'bg-white border border-neutral-300/50 text-neutral-900 rounded-bl-sm'
      )}>
        <p className="text-sm">{content}</p>
      </div>
      <span className="text-xs text-neutral-500 mt-1">{formatTime(timestamp)}</span>
    </div>
  )
}
