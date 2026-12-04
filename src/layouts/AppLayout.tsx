import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { CustomLoader } from '@/common/components'


export type BreadcrumbItem = {
  label: string
  path?: string
  href?: string
}

export default function AppLayout() {
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[] | null>(null)



  return (
    <div className="min-h-screen bg-gray-50">
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav aria-label="Breadcrumb" className="px-6 pt-4 text-sm text-gray-600">
          {breadcrumbs.map((item) => item.label).join(' / ')}
        </nav>
      ) : null}
      <main className="p-6">
        <Suspense fallback={<CustomLoader />}>
          <Outlet context={{ setBreadcrumbs }} />
        </Suspense>
      </main>
    </div>
  )
}
