import { Shield } from 'lucide-react'
import { SmartInsights } from './components/SmartInsights'
import { KPIMetrics } from './components/KPIMetrics'
import { TrafficTrendsChart } from './components/TrafficTrendsChart'
import { WhyThisMatters } from './components/WhyThisMatters'

function App() {
  return (
    <div className="min-h-screen bg-surface-primary text-text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between pb-6 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20">
              <Shield className="w-5 h-5 text-accent-blue" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Traffic Cop
              </h1>
              <p className="text-sm text-text-muted">
                Invalid Traffic Dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
            Live monitoring
          </div>
        </header>

        {/* Smart Insights — Hero (above the fold) */}
        <SmartInsights />

        {/* KPI Metrics */}
        <KPIMetrics />

        {/* Traffic Trends Chart */}
        <TrafficTrendsChart />

        {/* Why This Matters */}
        <WhyThisMatters />
      </div>
    </div>
  )
}

export default App
