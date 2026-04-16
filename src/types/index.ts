import type { LucideIcon } from 'lucide-react'

export type Severity = 'high' | 'medium' | 'low'

export interface Insight {
  id: string
  severity: Severity
  title: string
  actionLabel: string
  evidence: string
}

export interface Metric {
  id: string
  label: string
  value: string
  icon: LucideIcon
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
}

export interface ChartDataPoint {
  label: string
  invalidTraffic: number
  suspiciousTraffic: number
}

export type TimeRange = 'Day' | 'Week' | 'Month'
