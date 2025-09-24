import { ReactNode } from 'react'

interface InteractiveCardProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'default' | 'focused'
  className?: string
}

export function InteractiveCard({
  children,
  onClick,
  variant = 'default',
  className = '',
}: InteractiveCardProps) {
  const baseClasses = 'p-lg rounded-lg border transition-all duration-base cursor-pointer'
  const variantClasses = {
    default: 'bg-surface border-border shadow-card hover:shadow-lg',
    focused: 'bg-accent/10 border-accent shadow-card',
  }

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

