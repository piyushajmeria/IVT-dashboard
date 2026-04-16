import {
  ShieldAlert,
  Eye,
  Lock,
  Unlock,
  Bot,
  AlertTriangle,
  DollarSign,
} from 'lucide-react'
import type { Metric } from '../types'

export const metrics: Metric[] = [
  {
    id: 'invalid-traffic',
    label: 'Invalid Traffic (IVT)',
    value: '32.59%',
    icon: ShieldAlert,
    trend: 'up',
  },
  {
    id: 'suspicious-traffic',
    label: 'Suspicious Traffic',
    value: '2.28%',
    icon: Eye,
    trend: 'up',
  },
  {
    id: 'captcha-requested',
    label: 'Captcha Requested',
    value: '4.97%',
    icon: Lock,
    trend: 'neutral',
  },
  {
    id: 'captcha-solved',
    label: 'Captcha Solved',
    value: '1.11%',
    icon: Unlock,
    trend: 'down',
  },
  {
    id: 'ivt-sessions',
    label: 'IVT Sessions',
    value: '1,975',
    icon: Bot,
    subtitle: '91%',
    trend: 'up',
  },
  {
    id: 'unprotected-risk',
    label: 'Unprotected Risk',
    value: '3.1%',
    icon: AlertTriangle,
    trend: 'down',
  },
  {
    id: 'revenue-protected',
    label: 'Revenue Protected',
    value: '$1,240',
    icon: DollarSign,
    trend: 'up',
  },
]
