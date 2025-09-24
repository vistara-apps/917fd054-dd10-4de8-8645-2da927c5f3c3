import { ReactNode } from 'react'

interface ChatBubbleProps {
  children: ReactNode
  variant: 'user' | 'assistant'
}

export function ChatBubble({ children, variant }: ChatBubbleProps) {
  const isUser = variant === 'user'
  const bubbleClasses = isUser
    ? 'bg-primary text-surface self-end'
    : 'bg-surface text-text border border-border self-start'

  return (
    <div className={`max-w-[80%] p-md rounded-lg mb-sm ${bubbleClasses}`}>
      {children}
    </div>
  )
}

