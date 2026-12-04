import type { Ticket, TicketStatus, TicketStatusFilter } from '@/types'
import { STATUS_FILTER_OPTIONS, TICKET_STATUS_OPTIONS } from '../constants'
import { formatDate } from '../helper'
import { PriorityBadge, StatusBadge } from './TicketBadges'

interface TicketTableProps {
  tickets: Ticket[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
  searchValue: string
  statusFilter: TicketStatusFilter
  isLoading: boolean
  isFetching: boolean
  isError: boolean
  updatingTicketId: number | null
  onSearchChange: (value: string) => void
  onStatusFilterChange: (status: TicketStatusFilter) => void
  onPageChange: (nextPage: number) => void
  onStatusChange: (ticketId: number, status: TicketStatus) => void
  onViewTicket: (ticketId: number) => void
  onRequestDelete: (ticket: Ticket) => void
  onResetFilters: () => void
  onRetry: () => void
  onOpenCreate: () => void
}

const TicketTable = ({
  tickets,
  total,
  page,
  pageSize,
  totalPages,
  hasNext,
  hasPrev,
  searchValue,
  statusFilter,
  isLoading,
  isFetching,
  isError,
  updatingTicketId,
  onSearchChange,
  onStatusFilterChange,
  onPageChange,
  onStatusChange,
  onViewTicket,
  onRequestDelete,
  onResetFilters,
  onRetry,
  onOpenCreate,
}: TicketTableProps) => {
  const hasActiveFilters = Boolean(searchValue.trim()) || statusFilter !== 'all'
  const startItem = total === 0 ? 0 : (page - 1) * pageSize + 1
  const endItem = Math.min(page * pageSize, total)

  return (
    <section
      aria-label="Ticket management"
      className="rounded-lg border border-gray-200 bg-white shadow-xs"
    >
      <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <svg
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tickets by title..."
            aria-label="Search tickets by title"
            className="w-full rounded-md border border-gray-300 bg-white py-2 pr-8 pl-9 text-sm text-gray-900 placeholder-gray-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
          {searchValue ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-gray-600"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          ) : null}
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter tickets by status"
        >
          {STATUS_FILTER_OPTIONS.map((option) => {
            const isActive = statusFilter === option.value
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onStatusFilterChange(option.value)}
                aria-pressed={isActive}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {isError ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
          <p className="text-sm font-medium text-rose-700">
            Unable to load tickets.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md border border-gray-300 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Try Again
          </button>
        </div>
      ) : isLoading ? (
        <div className="divide-y divide-gray-100 p-4 sm:p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="h-6 w-16 animate-pulse rounded-full bg-gray-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
            </div>
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <svg
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">
            {hasActiveFilters ? 'No matching tickets' : 'No tickets yet'}
          </h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            {hasActiveFilters
              ? 'Try adjusting your search term or status filter.'
              : 'Create your first ticket to start tracking issues.'}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 rounded-md border border-gray-300 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Clear Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenCreate}
              className="mt-4 rounded-md bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Create Ticket
            </button>
          )}
        </div>
      ) : (
        <div
          className={`overflow-x-auto transition-opacity ${
            isFetching ? 'opacity-65' : 'opacity-100'
          }`}
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/70 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                <th className="px-4 py-3 sm:px-5">ID</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-right sm:px-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.map((ticket) => {
                const isRowUpdating = updatingTicketId === ticket.id
                return (
                  <tr
                    key={ticket.id}
                    className="transition-colors hover:bg-gray-50/70"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs font-medium text-gray-500 whitespace-nowrap sm:px-5">
                      #{ticket.id}
                    </td>
                    <td className="max-w-md px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onViewTicket(ticket.id)}
                        className="text-left font-medium text-gray-900 hover:text-slate-700 hover:underline"
                      >
                        {ticket.title}
                      </button>
                      {ticket.description ? (
                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {ticket.description}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <PriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-gray-500 whitespace-nowrap">
                      {formatDate(ticket.created_at)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap sm:px-5">
                      <div className="inline-flex items-center justify-end gap-2">
                        <label
                          htmlFor={`status-${ticket.id}`}
                          className="sr-only"
                        >
                          Change status for ticket #{ticket.id}
                        </label>
                        <select
                          id={`status-${ticket.id}`}
                          value={ticket.status}
                          disabled={isRowUpdating}
                          onChange={(event) =>
                            onStatusChange(
                              ticket.id,
                              event.target.value as TicketStatus
                            )
                          }
                          className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-700 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {TICKET_STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => onRequestDelete(ticket)}
                          disabled={isRowUpdating}
                          aria-label={`Delete ticket #${ticket.id}`}
                          title="Delete ticket"
                          className="rounded-md border border-gray-200 p-1.5 text-gray-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {!isError && !isLoading && total > 0 ? (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 text-xs text-gray-600 sm:flex-row sm:px-5 sm:text-sm">
          <p>
            Showing <span className="font-medium text-gray-900">{startItem}</span>
            –<span className="font-medium text-gray-900">{endItem}</span> of{' '}
            <span className="font-medium text-gray-900">{total}</span>{' '}
            {total === 1 ? 'ticket' : 'tickets'}
          </p>
          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs text-gray-500">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => onPageChange(page - 1)}
              disabled={!hasPrev || isFetching}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => onPageChange(page + 1)}
              disabled={!hasNext || isFetching}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default TicketTable
