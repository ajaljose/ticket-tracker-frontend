import type { TicketPriority, TicketStatus } from '@/types'
import {
  PRIORITY_BADGE_CLASSES,
  PRIORITY_LABELS,
  STATUS_BADGE_CLASSES,
  STATUS_LABELS,
} from '../constants'

export const StatusBadge = ({ status }: { status: TicketStatus }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_BADGE_CLASSES[status]}`}
  >
    {STATUS_LABELS[status]}
  </span>
)

export const PriorityBadge = ({ priority }: { priority: TicketPriority }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${PRIORITY_BADGE_CLASSES[priority]}`}
  >
    {PRIORITY_LABELS[priority]}
  </span>
)
