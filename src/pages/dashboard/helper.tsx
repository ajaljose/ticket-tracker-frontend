import { MAX_TITLE_LENGTH } from './constants'
import type { CreateTicketFormErrors, CreateTicketFormValues } from './types'

export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export const formatDateTime = (isoDate: string): string => {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export const validateCreateTicketForm = (
  values: CreateTicketFormValues
): CreateTicketFormErrors => {
  const errors: CreateTicketFormErrors = {}
  const trimmedTitle = values.title.trim()

  if (!trimmedTitle) {
    errors.title = 'Title is required.'
  } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`
  }

  if (!values.priority) {
    errors.priority = 'Priority is required.'
  }

  return errors
}
