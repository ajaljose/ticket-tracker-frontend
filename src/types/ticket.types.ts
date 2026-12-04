export type TicketStatus = 'open' | 'in_progress' | 'closed'

export type TicketPriority = 'low' | 'medium' | 'high'

export type TicketStatusFilter = TicketStatus | 'all'

export interface Ticket {
  id: number
  title: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  created_at: string
  updated_at: string
}

export interface TicketListParams {
  status?: TicketStatusFilter
  search?: string
  page?: number
  pageSize?: number
}

export interface TicketListResponse {
  data: Ticket[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface CreateTicketRequest {
  title: string
  description?: string
  priority: TicketPriority
}

export interface UpdateTicketRequest {
  id: number
  title?: string
  description?: string
  status?: TicketStatus
  priority?: TicketPriority
}

export interface TicketSummary {
  total: number
  open: number
  in_progress: number
  closed: number
  byPriority: {
    low: number
    medium: number
    high: number
  }
}
