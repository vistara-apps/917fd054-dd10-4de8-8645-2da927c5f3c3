import { forwardRef } from 'react'

interface TextInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  variant?: 'default' | 'multiline'
  className?: string
}

export const TextInput = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  TextInputProps
>(({ placeholder, value, onChange, variant = 'default', className = '' }, ref) => {
  const baseClasses = 'w-full px-md py-sm rounded-md border border-border bg-surface text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-fast'

  if (variant === 'multiline') {
    return (
      <textarea
        ref={ref as React.Ref<HTMLTextAreaElement>}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`${baseClasses} resize-none min-h-[100px] ${className}`}
        rows={4}
      />
    )
  }

  return (
    <input
      ref={ref as React.Ref<HTMLInputElement>}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className={`${baseClasses} ${className}`}
    />
  )
})

TextInput.displayName = 'TextInput'

