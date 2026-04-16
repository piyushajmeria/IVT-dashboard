import { metrics } from '../data/metrics'
import { MetricCard } from './ui/MetricCard'

export function KPIMetrics() {
  return (
    <section>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </section>
  )
}
