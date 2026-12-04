import type { TicketPriority, TicketStatus } from '@/types'
import type {
  PriorityOption,
  StatusFilterOption,
  StatusOption,
} from './types'

export const STATE_REDUCER_KEY = 'dashboard'

export const DEFAULT_PAGE_SIZE = 6

export const MAX_TITLE_LENGTH = 120

export const STATUS_FILTER_OPTIONS: readonly StatusFilterOption[] = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' },
]

export const TICKET_STATUS_OPTIONS: readonly StatusOption[] = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' },
]

export const TICKET_PRIORITY_OPTIONS: readonly PriorityOption[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export const STATUS_LABELS: Record<TicketStatus, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  closed: 'Closed',
}

export const STATUS_BADGE_CLASSES: Record<TicketStatus, string> = {
  open: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  in_progress: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  closed: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
}

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export const PRIORITY_BADGE_CLASSES: Record<TicketPriority, string> = {
  low: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
  medium: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  high: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200',
}

export const PRIORITY_BAR_CLASSES: Record<TicketPriority, string> = {
  low: 'bg-slate-400',
  medium: 'bg-amber-500',
  high: 'bg-rose-500',
}
