import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'destructive'
  disabled?: boolean
  className?: string
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
}: ButtonProps) {
  const baseClasses = 'px-lg py-sm rounded-md font-semibold transition-all duration-base disabled:opacity-50 disabled:cursor-not-allowed'
  const variantClasses = {
    primary: 'bg-primary text-surface hover:bg-primary/90',
    secondary: 'bg-surface text-text border border-border hover:bg-surface/80',
    destructive: 'bg-red-500 text-surface hover:bg-red-600',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

