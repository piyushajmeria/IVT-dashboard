import { useState, useMemo } from 'react'
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  ComposedChart,
} from 'recharts'
import { TrendingUp } from 'lucide-react'
import { Card } from './ui/Card'
import { ToggleGroup } from './ui/ToggleGroup'
import { chartData } from '../data/chartData'
import type { TimeRange } from '../types'

const timeRanges: TimeRange[] = ['Day', 'Week', 'Month']

interface TooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-border-default bg-surface-elevated px-4 py-3 shadow-xl">
      <p className="text-xs font-medium text-text-muted mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-text-secondary">{entry.name}:</span>
          <span className="font-semibold text-text-primary">
            {entry.value}%
          </span>
        </div>
      ))}
    </div>
  )
}

export function TrafficTrendsChart() {
  const [range, setRange] = useState<TimeRange>('Week')

  const data = chartData[range]

  const yDomain = useMemo(() => {
    const allValues = data.flatMap((d) => [
      d.invalidTraffic,
      d.suspiciousTraffic,
    ])
    const min = Math.min(...allValues)
    const max = Math.max(...allValues)
    const padding = (max - min) * 0.2
    return [Math.max(0, Math.floor(min - padding)), Math.ceil(max + padding)]
  }, [data])

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-surface-elevated">
            <TrendingUp className="w-4.5 h-4.5 text-text-secondary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              Traffic Trends
            </h3>
            <p className="text-xs text-text-muted">
              Invalid & suspicious traffic over time
            </p>
          </div>
        </div>
        <ToggleGroup
          options={timeRanges}
          selected={range}
          onChange={(v) => setRange(v as TimeRange)}
        />
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="invalidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="suspiciousGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#2a2a3a"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#5a5a6e', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#5a5a6e', fontSize: 12 }}
              tickFormatter={(v: number) => `${v}%`}
              dx={-10}
              domain={yDomain}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingBottom: 16, fontSize: 12 }}
              formatter={(value: string) => (
                <span className="text-text-secondary text-xs">{value}</span>
              )}
            />
            <Area
              type="monotone"
              dataKey="invalidTraffic"
              name="Invalid Traffic %"
              stroke="#f43f5e"
              strokeWidth={2.5}
              fill="url(#invalidGrad)"
              dot={false}
              activeDot={{
                r: 5,
                fill: '#f43f5e',
                stroke: '#0a0a0f',
                strokeWidth: 2,
              }}
            />
            <Area
              type="monotone"
              dataKey="suspiciousTraffic"
              name="Suspicious Traffic %"
              stroke="#fbbf24"
              strokeWidth={2.5}
              fill="url(#suspiciousGrad)"
              dot={false}
              activeDot={{
                r: 5,
                fill: '#fbbf24',
                stroke: '#0a0a0f',
                strokeWidth: 2,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
