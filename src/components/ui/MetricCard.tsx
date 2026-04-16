import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Card } from './Card'
import type { Metric } from '../../types'

const trendConfig = {
  up: { icon: TrendingUp, color: 'text-severity-high' },
  down: { icon: TrendingDown, color: 'text-accent-emerald' },
  neutral: { icon: Minus, color: 'text-text-muted' },
}

interface MetricCardProps {
  metric: Metric
}

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = metric.icon
  const trend = metric.trend ? trendConfig[metric.trend] : null
  const TrendIcon = trend?.icon

  return (
    <Card className="group hover:border-border-default/80 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-surface-elevated">
          <Icon className="w-4.5 h-4.5 text-text-secondary" />
        </div>
        {TrendIcon && trend && (
          <TrendIcon className={cn('w-4 h-4', trend.color)} />
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-bold tracking-tight text-text-primary">
          {metric.value}
        </span>
        {metric.subtitle && (
          <span className="text-sm font-medium text-text-muted">
            ({metric.subtitle})
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-text-secondary">{metric.label}</p>
    </Card>
  )
}
