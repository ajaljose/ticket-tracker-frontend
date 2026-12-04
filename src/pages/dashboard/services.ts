import { baseApi } from '@/services/baseApi'
import type { SampleState } from './types'

export const dashBoardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSampleById: build.query<SampleState, string>({
      query: (id) => `/sample/${id}`,
    }),
  }),
})

export const { useGetSampleByIdQuery } = dashBoardApi
