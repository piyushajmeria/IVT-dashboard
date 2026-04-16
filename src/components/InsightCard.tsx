import { ArrowRight, Info } from 'lucide-react'
import { cn } from '../lib/utils'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import type { Insight } from '../types'

const borderColors = {
  high: 'border-l-severity-high',
  medium: 'border-l-severity-medium',
  low: 'border-l-severity-low',
}

interface InsightCardProps {
  insight: Insight
}

export function InsightCard({ insight }: InsightCardProps) {
  return (
    <Card
      className={cn(
        'border-l-4 relative overflow-hidden',
        borderColors[insight.severity]
      )}
    >
      {insight.severity === 'high' && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-severity-high/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      )}
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <Badge severity={insight.severity} />
          <h3 className="text-base font-semibold text-text-primary">
            {insight.title}
          </h3>
        </div>

        <Button
          variant={insight.severity === 'high' ? 'primary' : 'secondary'}
          size="sm"
          className="mb-4"
        >
          {insight.actionLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>

        <div className="flex items-start gap-2 text-sm text-text-secondary">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-text-muted" />
          <p>{insight.evidence}</p>
        </div>
      </div>
    </Card>
  )
}
