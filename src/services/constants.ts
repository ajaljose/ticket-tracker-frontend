export const API_TAGS = {
  COMMON: 'Common',
} as const

export type ApiTag = (typeof API_TAGS)[keyof typeof API_TAGS]
