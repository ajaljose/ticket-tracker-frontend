/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react'
import type { RouteObject } from 'react-router'

const HomeDashboard = lazy(() => import('./components/HomeDashboard'))

export const dashboardRoutes: RouteObject[] = [
  {
    path: '',
    element: <HomeDashboard />,
  },
]
