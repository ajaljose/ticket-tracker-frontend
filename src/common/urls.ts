export const API_URL = {
  COMMON: {
    HEALTH: '/status',
  },
  TICKETS: {
    BASE: '/api/tickets',
    BY_ID: (id: number | string) => `/api/tickets/${id}`,
    SUMMARY: '/api/tickets/summary',
  },
} as const
