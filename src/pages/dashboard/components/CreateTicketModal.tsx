import { useState, type FormEvent } from 'react'
import { Modal } from '@/common/components'
import type { CreateTicketRequest, TicketPriority } from '@/types'
import { MAX_TITLE_LENGTH, TICKET_PRIORITY_OPTIONS } from '../constants'
import { validateCreateTicketForm } from '../helper'
import type { CreateTicketFormErrors, CreateTicketFormValues } from '../types'

interface CreateTicketModalProps {
  isOpen: boolean
  isSubmitting: boolean
  submitError: string | null
  onClose: () => void
  onSubmit: (payload: CreateTicketRequest) => Promise<void>
}

const INITIAL_VALUES: CreateTicketFormValues = {
  title: '',
  description: '',
  priority: 'medium',
}

const CreateTicketModal = ({
  isOpen,
  isSubmitting,
  submitError,
  onClose,
  onSubmit,
}: CreateTicketModalProps) => {
  const [values, setValues] = useState<CreateTicketFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<CreateTicketFormErrors>({})
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleClose = () => {
    if (isSubmitting) return
    setValues(INITIAL_VALUES)
    setErrors({})
    setHasSubmitted(false)
    onClose()
  }

  const updateField = <K extends keyof CreateTicketFormValues>(
    field: K,
    value: CreateTicketFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)
    if (hasSubmitted) {
      setErrors(validateCreateTicketForm(nextValues))
    } else if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmitted(true)

    const validationErrors = validateCreateTicketForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    await onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      priority: values.priority,
    })

    setValues(INITIAL_VALUES)
    setErrors({})
    setHasSubmitted(false)
  }

  const titleLength = values.title.trim().length

  return (
    <Modal
      isOpen={isOpen}
      title="Create Ticket"
      onClose={handleClose}
      disableClose={isSubmitting}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError ? (
          <div
            role="alert"
            className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
          >
            {submitError}
          </div>
        ) : null}

        <div>
          <div className="mb-1 flex items-center justify-between">
            <label
              htmlFor="ticket-title"
              className="block text-sm font-medium text-gray-700"
            >
              Title <span className="text-rose-600">*</span>
            </label>
            <span
              className={`text-xs tabular-nums ${
                titleLength > MAX_TITLE_LENGTH
                  ? 'font-medium text-rose-600'
                  : 'text-gray-400'
              }`}
            >
              {titleLength} / {MAX_TITLE_LENGTH}
            </span>
          </div>
          <input
            id="ticket-title"
            type="text"
            value={values.title}
            onChange={(event) => updateField('title', event.target.value)}
            disabled={isSubmitting}
            placeholder="Brief summary of the issue"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'ticket-title-error' : undefined}
            className={`w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 disabled:bg-gray-50 ${
              errors.title
                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                : 'border-gray-300 focus:border-slate-500 focus:ring-slate-200'
            }`}
          />
          {errors.title ? (
            <p
              id="ticket-title-error"
              role="alert"
              className="mt-1 text-xs font-medium text-rose-600"
            >
              {errors.title}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="ticket-description"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Description{' '}
            <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            id="ticket-description"
            rows={4}
            value={values.description}
            onChange={(event) => updateField('description', event.target.value)}
            disabled={isSubmitting}
            placeholder="Steps to reproduce, affected users, or relevant details"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:bg-gray-50"
          />
        </div>

        <div>
          <label
            htmlFor="ticket-priority"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Priority <span className="text-rose-600">*</span>
          </label>
          <select
            id="ticket-priority"
            value={values.priority}
            onChange={(event) =>
              updateField('priority', event.target.value as TicketPriority)
            }
            disabled={isSubmitting}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:bg-gray-50"
          >
            {TICKET_PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.priority ? (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
              {errors.priority}
            </p>
          ) : null}
        </div>

        <div className="flex justify-end gap-2.5 border-t border-gray-100 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent"
                aria-hidden="true"
              />
            ) : null}
            {isSubmitting ? 'Creating...' : 'Create Ticket'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default CreateTicketModal
