import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { CustomLoader, Toast } from '@/common/components'

export type BreadcrumbItem = {
  label: string
  path?: string
  href?: string
}

export default function AppLayout() {
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[] | null>(null)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav
          aria-label="Breadcrumb"
          className="mx-auto max-w-7xl px-4 pt-4 text-sm text-gray-600 sm:px-6"
        >
          {breadcrumbs.map((item) => item.label).join(' / ')}
        </nav>
      ) : null}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        <Suspense fallback={<CustomLoader />}>
          <Outlet context={{ setBreadcrumbs }} />
        </Suspense>
      </main>
      <Toast />
    </div>
  )
}
