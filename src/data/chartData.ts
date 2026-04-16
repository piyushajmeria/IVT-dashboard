import type { ChartDataPoint, TimeRange } from '../types'

const dayData: ChartDataPoint[] = [
  { label: '12am', invalidTraffic: 34.2, suspiciousTraffic: 2.1 },
  { label: '1am', invalidTraffic: 35.8, suspiciousTraffic: 2.4 },
  { label: '2am', invalidTraffic: 37.5, suspiciousTraffic: 3.2 },
  { label: '3am', invalidTraffic: 38.1, suspiciousTraffic: 3.5 },
  { label: '4am', invalidTraffic: 36.9, suspiciousTraffic: 3.1 },
  { label: '5am', invalidTraffic: 35.2, suspiciousTraffic: 2.8 },
  { label: '6am', invalidTraffic: 33.1, suspiciousTraffic: 2.3 },
  { label: '7am', invalidTraffic: 31.4, suspiciousTraffic: 2.0 },
  { label: '8am', invalidTraffic: 29.8, suspiciousTraffic: 1.8 },
  { label: '9am', invalidTraffic: 28.5, suspiciousTraffic: 1.6 },
  { label: '10am', invalidTraffic: 29.1, suspiciousTraffic: 1.7 },
  { label: '11am', invalidTraffic: 30.2, suspiciousTraffic: 1.9 },
  { label: '12pm', invalidTraffic: 31.5, suspiciousTraffic: 2.1 },
  { label: '1pm', invalidTraffic: 30.8, suspiciousTraffic: 2.0 },
  { label: '2pm', invalidTraffic: 31.2, suspiciousTraffic: 2.2 },
  { label: '3pm', invalidTraffic: 32.4, suspiciousTraffic: 2.3 },
  { label: '4pm', invalidTraffic: 33.1, suspiciousTraffic: 2.5 },
  { label: '5pm', invalidTraffic: 32.8, suspiciousTraffic: 2.4 },
  { label: '6pm', invalidTraffic: 31.5, suspiciousTraffic: 2.1 },
  { label: '7pm', invalidTraffic: 30.9, suspiciousTraffic: 1.9 },
  { label: '8pm', invalidTraffic: 31.8, suspiciousTraffic: 2.2 },
  { label: '9pm', invalidTraffic: 32.5, suspiciousTraffic: 2.4 },
  { label: '10pm', invalidTraffic: 33.2, suspiciousTraffic: 2.6 },
  { label: '11pm', invalidTraffic: 33.9, suspiciousTraffic: 2.8 },
]

const weekData: ChartDataPoint[] = [
  { label: 'Mon', invalidTraffic: 29.4, suspiciousTraffic: 1.8 },
  { label: 'Tue', invalidTraffic: 30.8, suspiciousTraffic: 2.0 },
  { label: 'Wed', invalidTraffic: 33.2, suspiciousTraffic: 2.4 },
  { label: 'Thu', invalidTraffic: 34.7, suspiciousTraffic: 2.6 },
  { label: 'Fri', invalidTraffic: 33.5, suspiciousTraffic: 2.5 },
  { label: 'Sat', invalidTraffic: 31.2, suspiciousTraffic: 2.1 },
  { label: 'Sun', invalidTraffic: 32.6, suspiciousTraffic: 2.3 },
]

const monthData: ChartDataPoint[] = [
  { label: 'Week 1', invalidTraffic: 27.3, suspiciousTraffic: 1.9 },
  { label: 'Week 2', invalidTraffic: 29.8, suspiciousTraffic: 2.1 },
  { label: 'Week 3', invalidTraffic: 31.5, suspiciousTraffic: 2.3 },
  { label: 'Week 4', invalidTraffic: 32.6, suspiciousTraffic: 2.3 },
]

export const chartData: Record<TimeRange, ChartDataPoint[]> = {
  Day: dayData,
  Week: weekData,
  Month: monthData,
}
