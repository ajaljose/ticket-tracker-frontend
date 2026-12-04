import type { StatusResponse } from '@/types'
import baseApi from './baseApi'
import { API_TAGS } from './constants'
import { API_URL } from '@/common'

export const commonApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSample: build.query<StatusResponse, void>({
      query: () => ({ url: API_URL.COMMON.HEALTH }),
      providesTags: [API_TAGS.COMMON],
    }),
  }),
})

export const { useGetSampleQuery } = commonApi
export { baseApi, API_TAGS }
