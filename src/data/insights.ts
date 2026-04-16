import type { Insight } from '../types'

export const insights: Insight[] = [
  {
    id: 'bot-campaign',
    severity: 'high',
    title: 'Suspected bot campaign detected',
    actionLabel: 'Pause Campaign',
    evidence:
      "'Spring_Promo' UTM source shows 68% IVT — likely automated click fraud",
  },
  {
    id: 'us-desktop-anomaly',
    severity: 'medium',
    title: 'US Desktop traffic anomaly',
    actionLabel: 'Review Traffic',
    evidence:
      'Desktop sessions from the US are 2.3x above baseline with low engagement',
  },
]
