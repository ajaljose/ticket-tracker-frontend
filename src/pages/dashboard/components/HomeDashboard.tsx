import { useEffect } from 'react'
import { useOutletContext } from 'react-router'
import type { BreadcrumbContext } from '../types'

const HomeDashboard = () => {
  const { setBreadcrumbs } = useOutletContext<BreadcrumbContext>()

  useEffect(() => {
    setBreadcrumbs(null)
  }, [setBreadcrumbs])

  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-2xl font-semibold text-gray-900">
        Ticket Tracker Dashboard
      </h1>
    </div>
  )
}

export default HomeDashboard
