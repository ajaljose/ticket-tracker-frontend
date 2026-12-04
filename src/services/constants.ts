export const API_TAGS = {
  COMMON: 'Common',
  TICKETS: 'Tickets',
  TICKET_SUMMARY: 'TicketSummary',
} as const

export type ApiTag = (typeof API_TAGS)[keyof typeof API_TAGS]
