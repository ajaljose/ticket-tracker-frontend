import { createBrowserRouter } from 'react-router'
import AppLayout from '@/layouts/AppLayout'
import { NotFound } from '@/common/components'
import { dashboardRoutes } from '@/pages/dashboard/route'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <NotFound />,
    children: [
      ...dashboardRoutes,
      {
        path: 'dashboard',
        children: dashboardRoutes,
        errorElement: <NotFound />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
