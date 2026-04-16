import { cn } from '../../lib/utils'
import type { Severity } from '../../types'

const severityStyles: Record<Severity, string> = {
  high: 'bg-severity-high/15 text-severity-high border-severity-high/30',
  medium: 'bg-severity-medium/15 text-severity-medium border-severity-medium/30',
  low: 'bg-severity-low/15 text-severity-low border-severity-low/30',
}

const severityLabels: Record<Severity, string> = {
  high: 'HIGH',
  medium: 'MEDIUM',
  low: 'LOW',
}

interface BadgeProps {
  severity: Severity
  className?: string
}

export function Badge({ severity, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider',
        severityStyles[severity],
        className
      )}
    >
      {severityLabels[severity]}
    </span>
  )
}
