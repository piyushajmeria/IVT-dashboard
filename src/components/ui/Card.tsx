import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
}

export function Card({ children, className, glow }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border-default bg-surface-card p-6',
        glow && 'shadow-[0_0_24px_-6px_rgba(59,130,246,0.15)]',
        className
      )}
    >
      {children}
    </div>
  )
}
