import { API_URL, REQUEST_METHOD } from '@/common'
import { API_TAGS, baseApi } from '@/services'
import type {
  CreateTicketRequest,
  Ticket,
  TicketListParams,
  TicketListResponse,
  TicketSummary,
  UpdateTicketRequest,
} from '@/types'

export const dashBoardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTickets: build.query<TicketListResponse, TicketListParams>({
      query: ({ status, search, page = 1, pageSize = 6 }) => {
        const params: Record<string, string | number> = {
          page,
          pageSize,
        }
        if (status && status !== 'all') {
          params.status = status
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
      providesTags: (_result, _error, id) => [{ type: API_TAGS.TICKETS, id }],
    }),

    getTicketSummary: build.query<TicketSummary, void>({
      query: () => ({
        url: API_URL.TICKETS.SUMMARY,
        method: REQUEST_METHOD.GET,
      }),
      providesTags: [API_TAGS.TICKET_SUMMARY],
    }),

    createTicket: build.mutation<Ticket, CreateTicketRequest>({
      query: (body) => ({
        url: API_URL.TICKETS.BASE,
        method: REQUEST_METHOD.POST,
        body,
      }),
      invalidatesTags: [
        { type: API_TAGS.TICKETS, id: 'LIST' },
        API_TAGS.TICKET_SUMMARY,
      ],
    }),

    updateTicket: build.mutation<Ticket, UpdateTicketRequest>({
      query: ({ id, ...body }) => ({
        url: API_URL.TICKETS.BY_ID(id),
        method: REQUEST_METHOD.PUT,
        body,
      }),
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
