import { API_URL, REQUEST_METHOD } from '@/common'
import { API_TAGS, baseApi } from '@/services'
import type {
  CreateTicketRequest,
  Ticket,
  TicketListParams,
  TicketListResponse,
  TicketPriority,
  TicketStatus,
  TicketSummary,
  UpdateTicketRequest,
} from '@/types'

interface BackendTicketResponse {
  id: number
  title: string
  description?: string | null
  status: string
  priority: TicketPriority
  createdAt?: string
  updatedAt?: string
  created_at?: string
  updated_at?: string
}

interface BackendTicketListResponse {
  items: BackendTicketResponse[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}

interface BackendTicketSummaryResponse {
  totalTickets: number
  byStatus: {
    open?: number
    'in-progress'?: number
    resolved?: number
  }
  byPriority: {
    low?: number
    medium?: number
    high?: number
  }
}

const toBackendStatus = (status: TicketStatus): string => {
  switch (status) {
    case 'in_progress':
      return 'in-progress'
    case 'closed':
      return 'resolved'
    default:
      return status
  }
}

const fromBackendStatus = (status: string): TicketStatus => {
  switch (status) {
    case 'in-progress':
    case 'in_progress':
      return 'in_progress'
    case 'resolved':
    case 'closed':
      return 'closed'
    default:
      return 'open'
  }
}

const mapTicket = (raw: BackendTicketResponse): Ticket => ({
  id: raw.id,
  title: raw.title,
  description: raw.description ?? '',
  status: fromBackendStatus(raw.status),
  priority: raw.priority,
  created_at: raw.created_at ?? raw.createdAt ?? '',
  updated_at: raw.updated_at ?? raw.updatedAt ?? '',
})

const mapTicketListResponse = (
  raw: TicketListResponse | BackendTicketListResponse
): TicketListResponse => {
  if ('data' in raw) {
    return {
      ...raw,
      data: raw.data.map(mapTicket),
    }
  }

  const total = raw.totalCount ?? 0
  const pageSize = raw.pageSize || 10
  const totalPages = raw.totalPages > 0 ? raw.totalPages : 1
  const page = raw.page || 1

  return {
    data: (raw.items ?? []).map(mapTicket),
    total,
    page,
    pageSize,
    totalPages,
    hasNext: raw.totalPages > 0 && page < raw.totalPages,
    hasPrev: page > 1,
  }
}

const mapTicketSummaryResponse = (
  raw: TicketSummary | BackendTicketSummaryResponse
): TicketSummary => {
  if ('total' in raw) {
    return raw
  }

  return {
    total: raw.totalTickets ?? 0,
    open: raw.byStatus?.open ?? 0,
    in_progress: raw.byStatus?.['in-progress'] ?? 0,
    closed: raw.byStatus?.resolved ?? 0,
    byPriority: {
      low: raw.byPriority?.low ?? 0,
      medium: raw.byPriority?.medium ?? 0,
      high: raw.byPriority?.high ?? 0,
    },
  }
}

export const dashBoardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTickets: build.query<TicketListResponse, TicketListParams>({
      query: ({ status, search, page = 1, pageSize = 6 }) => {
        const params: Record<string, string | number> = {
          page,
          pageSize,
        }
        if (status && status !== 'all') {
          params.status =  status
        }
        if (search && search.trim()) {
          params.search = search.trim()
        }

        return {
          url: API_URL.TICKETS.BASE,
          method: REQUEST_METHOD.GET,
          params,
        }
      },
      transformResponse: mapTicketListResponse,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: API_TAGS.TICKETS,
                id,
              })),
              { type: API_TAGS.TICKETS, id: 'LIST' },
            ]
          : [{ type: API_TAGS.TICKETS, id: 'LIST' }],
    }),

    getTicketById: build.query<Ticket, number>({
      query: (id) => ({
        url: API_URL.TICKETS.BY_ID(id),
        method: REQUEST_METHOD.GET,
      }),
      transformResponse: mapTicket,
      providesTags: (_result, _error, id) => [{ type: API_TAGS.TICKETS, id }],
    }),

    getTicketSummary: build.query<TicketSummary, void>({
      query: () => ({
        url: API_URL.TICKETS.SUMMARY,
        method: REQUEST_METHOD.GET,
      }),
      transformResponse: mapTicketSummaryResponse,
      providesTags: [API_TAGS.TICKET_SUMMARY],
    }),

    createTicket: build.mutation<Ticket, CreateTicketRequest>({
      query: (body) => ({
        url: API_URL.TICKETS.BASE,
        method: REQUEST_METHOD.POST,
        body: {
          title: body.title,
          description: body.description?.trim() ? body.description.trim() : null,
          priority: body.priority,
        },
      }),
      transformResponse: mapTicket,
      invalidatesTags: [
        { type: API_TAGS.TICKETS, id: 'LIST' },
        API_TAGS.TICKET_SUMMARY,
      ],
    }),

    updateTicket: build.mutation<Ticket, UpdateTicketRequest>({
      query: ({ id, ...body }) => ({
        url: API_URL.TICKETS.BY_ID(id),
        method: REQUEST_METHOD.PUT,
        body: {
          title: body.title,
          description: body.description?.trim() ? body.description.trim() : null,
          status:
            body.status 
              ? toBackendStatus(body.status)
              : body.status,
          priority: body.priority,
        },
      }),
      transformResponse: mapTicket,
      invalidatesTags: (_result, _error, { id }) => [
        { type: API_TAGS.TICKETS, id },
        { type: API_TAGS.TICKETS, id: 'LIST' },
        API_TAGS.TICKET_SUMMARY,
      ],
    }),

    deleteTicket: build.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: API_URL.TICKETS.BY_ID(id),
        method: REQUEST_METHOD.DELETE,
      }),
      transformResponse: (_response, _meta, id) => ({ success: true, id }),
      invalidatesTags: (_result, _error, id) => [
        { type: API_TAGS.TICKETS, id },
        { type: API_TAGS.TICKETS, id: 'LIST' },
        API_TAGS.TICKET_SUMMARY,
      ],
    }),
  }),
})

export const {
  useGetTicketsQuery,
  useGetTicketByIdQuery,
  useGetTicketSummaryQuery,
  useCreateTicketMutation,
  useUpdateTicketMutation,
  useDeleteTicketMutation,
} = dashBoardApi
