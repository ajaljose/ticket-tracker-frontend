import { Modal } from '@/common/components'
import type { TicketStatus } from '@/types'
import { TICKET_STATUS_OPTIONS } from '../constants'
import { formatDateTime } from '../helper'
import { useGetTicketByIdQuery } from '../services'
import { PriorityBadge, StatusBadge } from './TicketBadges'

interface TicketDetailModalProps {
  ticketId: number | null
  isUpdatingStatus: boolean
  onClose: () => void
  onStatusChange: (ticketId: number, status: TicketStatus) => void
}

const TicketDetailModal = ({
  ticketId,
  isUpdatingStatus,
  onClose,
  onStatusChange,
}: TicketDetailModalProps) => {
  const {
    data: ticket,
    isLoading,
    isError,
    refetch,
  } = useGetTicketByIdQuery(ticketId ?? 0, {
    skip: ticketId === null,
  })

  return (
    <Modal
      isOpen={ticketId !== null}
      title={ticket ? `Ticket #${ticket.id}` : 'Ticket Details'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="space-y-3 py-2">
          <div className="h-5 w-3/4 animate-pulse rounded bg-gray-100" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-gray-100" />
          <div className="h-20 w-full animate-pulse rounded bg-gray-100" />
        </div>
      ) : isError || !ticket ? (
        <div className="flex items-center justify-between rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>Unable to load ticket details.</span>
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded border border-rose-300 bg-white px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              {ticket.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
          </div>

          <div className="rounded-md border border-gray-200 bg-gray-50 p-3.5">
            <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
              Description
            </p>
            <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-wrap text-gray-700">
              {ticket.description || 'No description provided.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 text-xs text-gray-500 sm:grid-cols-2">
            <div>
              <span className="font-medium text-gray-700">Created:</span>{' '}
              {formatDateTime(ticket.created_at)}
            </div>
            <div>
              <span className="font-medium text-gray-700">Last Updated:</span>{' '}
              {formatDateTime(ticket.updated_at)}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="detail-status-select"
                className="text-sm font-medium text-gray-700"
              >
                Status:
              </label>
              <select
                id="detail-status-select"
                value={ticket.status}
                disabled={isUpdatingStatus}
                onChange={(event) =>
                  onStatusChange(ticket.id, event.target.value as TicketStatus)
                }
                className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-800 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:opacity-60"
              >
                {TICKET_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-gray-300 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default TicketDetailModal
