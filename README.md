# Ticket Tracker Frontend

A React + TypeScript dashboard for **Ticket Tracker**, integrated with the ASP.NET Core `ticket-tracker-backend` REST API (with an optional built-in mock API mode for standalone UI testing).

## Overview

The application provides an interactive ticket management dashboard featuring:

- **Summary metrics cards** (Total, Open, In Progress, Closed/Resolved counts)
- **Filterable, searchable, paginated ticket table** (status chips + debounced title search + pagination)
- **Ticket creation modal** with client-side validation and backend `ProblemDetails` error feedback
- **Ticket detail modal** showing description and UTC-formatted timestamps
- **Inline status updates** and **soft-delete confirmation dialog** with toast notifications

---

## Folder Structure

```text
ticket-tracker-frontend/
├── .env
├── .env.example
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── app/
    │   ├── hooks.ts
    │   ├── routes.tsx
    │   └── store.ts
    ├── common/
    │   ├── components/         # ConfirmDialog, ErrorBoundary, Modal, Toast, etc.
    │   ├── constants.ts
    │   └── urls.ts             # API route definitions
    ├── layouts/
    │   └── AppLayout.tsx
    ├── pages/
    │   ├── common-services/    # Global toast Redux slice
    │   └── dashboard/
    │       ├── components/     # HomeDashboard, SummaryCards, TicketTable, Modals, Badges
    │       ├── constants.tsx   # Status/priority options, labels, badge styles
    │       ├── helper.tsx      # Date formatting & form validation
    │       ├── services.ts     # RTK Query endpoints + backend/frontend DTO mappers
    │       └── types.ts
    ├── services/
    │   ├── baseApi.ts          # RTK Query base API slice
    │   ├── baseQueryWithToast.ts
    │   └── mock/               # In-browser mock API & seed data
    ├── types/                  # Shared API & domain TypeScript interfaces
    └── utils/
        └── https.ts            # Fetch wrapper, mock toggle, ProblemDetails error extractor
```

---

## How to Set Up and Run

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended) and `npm`
- Running `ticket-tracker-backend` API (unless using mock mode)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Check `.env` (or copy from `.env.example`):

```env
# Connect to the ASP.NET Core backend
VITE_USE_MOCK_API=false
VITE_API_URL=http://localhost:5285
```

- **Live Backend Mode (`VITE_USE_MOCK_API=false`):** Sends all requests to `VITE_API_URL` (default `http://localhost:5285`, matching `TicketTracker.Api`'s `launchSettings.json`). Make sure the backend is running first.
- **Standalone Mock Mode (`VITE_USE_MOCK_API=true`):** Uses the in-browser mock store in `src/services/mock/ticketsMockApi.ts` with no backend required.

### 3. Run the Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser (allowed by default in the backend's Development CORS policy).

### 4. Build and Lint

```bash
# Type-check and create production bundle
npm run build

# Run ESLint
npm run lint
```

---

## Technology Choices & Why

| Choice | Why |
| --- | --- |
| **React 19 + TypeScript (strict)** | Enables modular UI components with compile-time type safety across props, forms, and API contracts. |
| **Vite 8** | Fast HMR during development, clean path aliasing (`@/*`), and simple `.env` configuration. |
| **Redux Toolkit + RTK Query (`baseApi`)** | Eliminates manual fetch boilerplate and gives automatic cache invalidation (`Tickets` list/item + `TicketSummary` tags) when tickets are created, updated, or deleted. |
| **Tailwind CSS v4 (`@tailwindcss/vite`)** | Allows consistent, accessible spacing, badges, and responsive layouts without maintaining separate CSS stylesheets. |
| **React Router v8** | Provides structured layout nesting (`AppLayout`), breadcrumbs context, and fallback `NotFound` handling. |
| **Boundary adapter pattern in `src/pages/dashboard/services.ts`** | Translates between ASP.NET Core DTOs (`items`, `totalCount`, `totalTickets`, `byStatus`, `in-progress`, `resolved`, `createdAt`) and UI types (`data`, `total`, `in_progress`, `closed`, `created_at`), keeping both live backend and mock mode working without rewriting UI components. |
| **Centralized `ProblemDetails` parsing (`src/utils/https.ts`)** | Parses `application/problem+json` responses and extracts `ValidationProblemDetails` field errors (`errors`), `detail`, or `title` consistently for both toast notifications and inline modal alerts. |

---

## Assumptions

- **Backend URL & CORS:** Assumes `ticket-tracker-backend` is running on `http://localhost:5285` and allows `http://localhost:5173` via CORS.
- **Status terminology mapping:** The backend uses `in-progress` and `resolved`, while the frontend UI represents them internally as `in_progress` and `closed` (displayed as *In Progress* and *Closed*). The mapper in `src/pages/dashboard/services.ts` translates transparently at the API boundary.
- **Full `PUT` updates for status changes:** Because the backend's `PUT /api/tickets/{id}` requires `title`, `status`, and `priority`, `HomeDashboard.tsx` sends the ticket's existing fields alongside the new status (fetching via `getTicketById` if not in the current list cache).
- **Unauthenticated access:** No login flow is implemented; the `Authorization` header logic in `src/utils/https.ts` is optional/dormant unless a `token` is stored in `localStorage`.
- **Single-page default size:** The dashboard requests `pageSize = 6` (`DEFAULT_PAGE_SIZE`) per page.

---

## What I Would Improve With More Time

1. **Automated Frontend Tests:** Add Vitest + React Testing Library tests (with MSW) covering search debouncing, status filtering, pagination, create modal validation, error alerts, and delete confirmation flows.
2. **Full Ticket Editing UI:** Add an edit form in `TicketDetailModal` so users can update `title`, `description`, and `priority` in addition to `status`.
3. **Align UI Status Terminology & Add Priority Filter:** Align frontend labels (`Resolved` vs `Closed`) directly with backend terminology or make them explicit, and add priority filtering and column sorting controls.
4. **URL-Synced Filters & Pagination:** Sync `status`, `search`, and `page` with URL query params (`useSearchParams`) so filtered views survive page reloads and can be shared/bookmarked.
5. **Accessibility & Keyboard Polish:** Audit focus trapping inside `Modal` / `ConfirmDialog` (`Escape` handling, `aria-live` announcements for toast/table updates) and verify responsive layouts at narrow mobile viewports.
6. **Client-Side Description Length Indicator:** Mirror the backend's 1,000-character limit with a live character counter and pre-submit validation in `CreateTicketModal`.
