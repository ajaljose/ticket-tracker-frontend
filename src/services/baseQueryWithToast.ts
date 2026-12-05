import type {
  BaseQueryFn,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query'
import {
  extractApiErrorMessage,
  getBaseQuery,
  type CustomFetchArgs,
} from '@/utils/https'
import { setToastAction } from '@/pages/common-services/slice'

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
    const errorObj = result.error as { status?: number; data?: unknown }
    const status = errorObj.status
    const data = errorObj.data

    if (status !== 401) {
      api.dispatch(
        setToastAction({
          open: true,
          variant: 'warning',
          message: extractApiErrorMessage(data, 'Something went wrong'),
        })
      )
    } else {
      api.dispatch(
        setToastAction({
          open: true,
          variant: 'error',
          message: extractApiErrorMessage(data, 'Unauthorized'),
        })
      )
    }
  }

  return result
}
