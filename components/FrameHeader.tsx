interface FrameHeaderProps {
  title: string
  subtitle?: string
}

export function FrameHeader({ title, subtitle }: FrameHeaderProps) {
  return (
    <div className="text-center mb-xl">
      <h1 className="text-display font-bold text-text mb-sm">{title}</h1>
      {subtitle && (
        <p className="text-body text-text-muted">{subtitle}</p>
      )}
    </div>
  )
}

