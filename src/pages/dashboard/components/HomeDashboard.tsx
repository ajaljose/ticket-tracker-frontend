import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'
import { useAppDispatch } from '@/app/hooks'
import { ConfirmDialog } from '@/common/components'
import { setToastAction } from '@/pages/common-services/slice'
import type {
  CreateTicketRequest,
  Ticket,
  TicketStatus,
  TicketStatusFilter,
} from '@/types'
import { DEFAULT_PAGE_SIZE, STATUS_LABELS } from '../constants'
import {
  dashBoardApi,
  useCreateTicketMutation,
  useDeleteTicketMutation,
  useGetTicketSummaryQuery,
  useGetTicketsQuery,
  useUpdateTicketMutation,
} from '../services'
import { extractApiErrorMessage } from '@/utils/https'
import type { BreadcrumbContext } from '../types'
import CreateTicketModal from './CreateTicketModal'
import SummaryCards from './SummaryCards'
import TicketDetailModal from './TicketDetailModal'
import TicketTable from './TicketTable'

const extractErrorMessage = (error: unknown, fallback: string): string => {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    return extractApiErrorMessage(error.data, fallback)
  }
  return fallback
}

const HomeDashboard = () => {
  const dispatch = useAppDispatch()
  const { setBreadcrumbs } = useOutletContext<BreadcrumbContext>()

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<TicketStatusFilter>('all')
  const [page, setPage] = useState(1)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null)
  const [ticketToDelete, setTicketToDelete] = useState<Ticket | null>(null)
  const [updatingTicketId, setUpdatingTicketId] = useState<number | null>(null)

  useEffect(() => {
    setBreadcrumbs(null)
  }, [setBreadcrumbs])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput)
    }, 250)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  const {
    data: summaryData,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    refetch: refetchSummary,
  } = useGetTicketSummaryQuery()

  const {
    data: ticketsData,
    isLoading: isTicketsLoading,
    isFetching: isTicketsFetching,
    isError: isTicketsError,
    refetch: refetchTickets,
  } = useGetTicketsQuery({
    status: statusFilter,
    search: debouncedSearch,
    page,
    pageSize: DEFAULT_PAGE_SIZE,
  })

  const [createTicket, { isLoading: isCreating }] = useCreateTicketMutation()
  const [updateTicket] = useUpdateTicketMutation()
  const [deleteTicket, { isLoading: isDeleting }] = useDeleteTicketMutation()

  const activePage = ticketsData?.page ?? page

  const handleSearchChange = (value: string) => {
    setSearchInput(value)
    setPage(1)
  }

  const handleStatusFilterChange = (status: TicketStatusFilter) => {
    setStatusFilter(status)
    setPage(1)
  }

  const handleResetFilters = () => {
    setSearchInput('')
    setDebouncedSearch('')
    setStatusFilter('all')
    setPage(1)
  }

  const handleCreateTicket = async (payload: CreateTicketRequest) => {
    setCreateError(null)
    try {
      const created = await createTicket(payload).unwrap()
      setIsCreateOpen(false)
      setPage(1)
      dispatch(
        setToastAction({
          open: true,
          variant: 'success',
          message: `Ticket #${created.id} created.`,
        })
      )
    } catch (error) {
      setCreateError(
        extractErrorMessage(error, 'Failed to create ticket. Please try again.')
      )
      throw error
    }
  }

  const handleStatusChange = async (ticketId: number, status: TicketStatus) => {
    setUpdatingTicketId(ticketId)
    try {
      const targetTicket =
        ticketsData?.data.find((item) => item.id === ticketId) ??
        (await dispatch(
          dashBoardApi.endpoints.getTicketById.initiate(ticketId)
        ).unwrap())

      await updateTicket({
        id: ticketId,
        title: targetTicket.title,
        description: targetTicket.description,
        status,
        priority: targetTicket.priority,
      }).unwrap()

      dispatch(
        setToastAction({
          open: true,
          variant: 'success',
          message: `Ticket #${ticketId} marked as ${STATUS_LABELS[status]}.`,
        })
      )
    } catch {
      // Error toast is dispatched by baseQueryWithToast
    } finally {
      setUpdatingTicketId(null)
    }
  }

  const handleConfirmDelete = async () => {
    if (!ticketToDelete) return
    const target = ticketToDelete

    try {
      await deleteTicket(target.id).unwrap()
      setTicketToDelete(null)
      if (selectedTicketId === target.id) {
        setSelectedTicketId(null)
      }
      if (ticketsData && ticketsData.data.length === 1 && activePage > 1) {
        setPage(activePage - 1)
      }
      dispatch(
        setToastAction({
          open: true,
          variant: 'success',
          message: `Ticket #${target.id} deleted.`,
        })
      )
    } catch {
      // Error toast is dispatched by baseQueryWithToast
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Ticket Tracker
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor incoming issues, update ticket statuses, and track priority
            distribution.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setCreateError(null)
            setIsCreateOpen(true)
          }}
          className="inline-flex items-center justify-center gap-2 self-start rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-slate-800 sm:self-auto"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
          </svg>
          Create Ticket
        </button>
      </header>

      <SummaryCards
        summary={summaryData}
        isLoading={isSummaryLoading}
        isError={isSummaryError}
        onRetry={() => refetchSummary()}
      />


      <TicketTable
        tickets={ticketsData?.data ?? []}
        total={ticketsData?.total ?? 0}
        page={activePage}
        pageSize={ticketsData?.pageSize ?? DEFAULT_PAGE_SIZE}
        totalPages={ticketsData?.totalPages ?? 1}
        hasNext={ticketsData?.hasNext ?? false}
        hasPrev={ticketsData?.hasPrev ?? false}
        searchValue={searchInput}
        statusFilter={statusFilter}
        isLoading={isTicketsLoading}
        isFetching={isTicketsFetching}
        isError={isTicketsError}
        updatingTicketId={updatingTicketId}
        onSearchChange={handleSearchChange}
        onStatusFilterChange={handleStatusFilterChange}
        onPageChange={setPage}
        onStatusChange={handleStatusChange}
        onViewTicket={setSelectedTicketId}
        onRequestDelete={setTicketToDelete}
        onResetFilters={handleResetFilters}
        onRetry={() => refetchTickets()}
        onOpenCreate={() => {
          setCreateError(null)
          setIsCreateOpen(true)
        }}
      />

      <CreateTicketModal
        isOpen={isCreateOpen}
        isSubmitting={isCreating}
        submitError={createError}
        onClose={() => {
          setCreateError(null)
          setIsCreateOpen(false)
        }}
        onSubmit={handleCreateTicket}
      />

      <TicketDetailModal
        ticketId={selectedTicketId}
        isUpdatingStatus={
          selectedTicketId !== null && updatingTicketId === selectedTicketId
        }
        onClose={() => setSelectedTicketId(null)}
        onStatusChange={handleStatusChange}
      />

      <ConfirmDialog
        isOpen={ticketToDelete !== null}
        title="Delete Ticket"
        message={
          ticketToDelete
            ? `Are you sure you want to delete ticket #${ticketToDelete.id} ("${ticketToDelete.title}")? This action cannot be undone.`
            : ''
        }
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!isDeleting) setTicketToDelete(null)
        }}
      />
    </div>
  )
}

export default HomeDashboard
