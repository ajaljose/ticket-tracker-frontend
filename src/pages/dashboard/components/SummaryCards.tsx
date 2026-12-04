import type { TicketSummary } from '@/types'

interface SummaryCardsProps {
  summary?: TicketSummary
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

interface CardConfig {
  key: keyof Pick<TicketSummary, 'total' | 'open' | 'in_progress' | 'closed'>
  label: string
  accentClass: string
  iconBgClass: string
}

const CARD_CONFIGS: readonly CardConfig[] = [
  {
    key: 'total',
    label: 'Total Tickets',
    accentClass: 'text-gray-900',
    iconBgClass: 'bg-gray-100 text-gray-600',
  },
  {
    key: 'open',
    label: 'Open Tickets',
    accentClass: 'text-blue-700',
    iconBgClass: 'bg-blue-50 text-blue-600',
  },
  {
    key: 'in_progress',
    label: 'In Progress Tickets',
    accentClass: 'text-amber-700',
    iconBgClass: 'bg-amber-50 text-amber-600',
  },
  {
    key: 'closed',
    label: 'Closed Tickets',
    accentClass: 'text-emerald-700',
    iconBgClass: 'bg-emerald-50 text-emerald-600',
  },
]

const CardIcon = ({ cardKey }: { cardKey: CardConfig['key'] }) => {
  switch (cardKey) {
    case 'total':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 4.75A1.75 1.75 0 014.75 3h10.5A1.75 1.75 0 0117 4.75v2.382a1.75 1.75 0 01-.513 1.237l-.39.39a1.25 1.25 0 000 1.768l.39.39c.328.328.513.773.513 1.237v3.096A1.75 1.75 0 0115.25 17H4.75A1.75 1.75 0 013 15.25v-3.096c0-.464.185-.909.513-1.237l.39-.39a1.25 1.25 0 000-1.768l-.39-.39A1.75 1.75 0 013 7.132V4.75z" />
        </svg>
      )
    case 'open':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v3.5c0 .414.336.75.75.75h2.5a.75.75 0 000-1.5h-1.75v-2.75z"
            clipRule="evenodd"
          />
        </svg>
      )
    case 'in_progress':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
            clipRule="evenodd"
          />
        </svg>
      )
    case 'closed':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
            clipRule="evenodd"
          />
        </svg>
      )
  }
}

const SummaryCards = ({
  summary,
  isLoading,
  isError,
  onRetry,
}: SummaryCardsProps) => {
  if (isError) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
        <span>Failed to load ticket summary metrics.</span>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md border border-rose-300 bg-white px-3 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <section aria-label="Ticket summary">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARD_CONFIGS.map((card) => (
          <div
            key={card.key}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-md ${card.iconBgClass}`}
              >
                <CardIcon cardKey={card.key} />
              </span>
            </div>
            {isLoading || !summary ? (
              <div className="mt-3 h-8 w-16 animate-pulse rounded bg-gray-100" />
            ) : (
              <p
                className={`mt-2 text-3xl font-semibold tracking-tight ${card.accentClass}`}
              >
                {summary[card.key]}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default SummaryCards
