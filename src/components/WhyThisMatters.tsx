import { AlertTriangle } from 'lucide-react'
import { Card } from './ui/Card'
import { whyThisMatters } from '../data/content'

export function WhyThisMatters() {
  return (
    <Card className="border-l-4 border-l-severity-medium/60">
      <div className="flex items-start gap-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-severity-medium/10 shrink-0">
          <AlertTriangle className="w-5 h-5 text-severity-medium" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-text-primary mb-2">
            Why This Matters
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            {whyThisMatters}
          </p>
        </div>
      </div>
    </Card>
  )
}
