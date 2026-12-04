import { createApi } from '@reduxjs/toolkit/query/react'
import { API_TAGS } from './constants'
import { baseQueryWithToast } from './baseQueryWithToast'

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithToast,
  tagTypes: Object.values(API_TAGS),
  endpoints: () => ({}),
})

export default baseApi
