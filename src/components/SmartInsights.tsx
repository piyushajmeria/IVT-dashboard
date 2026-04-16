import { Sparkles } from 'lucide-react'
import { insights } from '../data/insights'
import { InsightCard } from './InsightCard'

export function SmartInsights() {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20">
          <Sparkles className="w-5 h-5 text-accent-blue" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Smart IVT Insights
          </h2>
          <p className="text-sm text-text-muted">
            AI-powered anomaly detection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {insights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>
    </section>
  )
}
