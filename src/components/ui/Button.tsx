import { cn } from '../../lib/utils'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md'
  className?: string
  onClick?: () => void
}

const variantStyles = {
  primary:
    'bg-accent-blue text-white hover:bg-accent-blue/90 shadow-sm shadow-accent-blue/25',
  secondary:
    'border border-border-default text-text-primary hover:bg-surface-elevated hover:border-border-default/80',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated',
}

const sizeStyles = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

export function Button({
  children,
  variant = 'primary',
  size = 'sm',
  className,
  onClick,
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg font-medium transition-colors cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
