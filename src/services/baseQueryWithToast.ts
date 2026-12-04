import type {
  BaseQueryFn,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query'
import { getBaseQuery, type CustomFetchArgs } from '@/utils/https'
import { setToastAction } from '@/pages/common-services/slice'

interface ErrorPayload {
  message?: string
  error?: string
}

export const baseQueryWithToast: BaseQueryFn<
  string | CustomFetchArgs,
  unknown,
  unknown,
  Record<string, unknown>,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const baseQuery = getBaseQuery()
  const result = await baseQuery(args, api, extraOptions)

  if (result.error) {
    const errorObj = result.error as { status?: number; data?: ErrorPayload }
    const status = errorObj.status
    const data = errorObj.data

    if (status !== 401) {
      api.dispatch(
        setToastAction({
          open: true,
          variant: 'warning',
          message: data?.message || data?.error || 'Something went wrong',
        })
      )
    } else {
      api.dispatch(
        setToastAction({
          open: true,
          variant: 'error',
          message: data?.message || 'Unauthorized',
        })
      )
    }
  }

  return result
}
