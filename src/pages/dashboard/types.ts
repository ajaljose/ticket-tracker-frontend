import type { TicketPriority, TicketStatus, TicketStatusFilter } from '@/types'

export interface SampleState {
  id?: string
  title: string
}

export type BreadcrumbItem = {
  label: string
  path?: string
}

export type BreadcrumbContext = {
  setBreadcrumbs: (items: BreadcrumbItem[] | null) => void
}

export interface CreateTicketFormValues {
  title: string
  description: string
  priority: TicketPriority
}

export interface CreateTicketFormErrors {
  title?: string
  description?: string
  priority?: string
}

export interface StatusOption {
  value: TicketStatus
  label: string
}

export interface StatusFilterOption {
  value: TicketStatusFilter
  label: string
}

export interface PriorityOption {
  value: TicketPriority
  label: string
}
