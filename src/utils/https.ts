import { RESPONSE_TYPE, type ResponseType } from '@/common'
import type { BaseQueryFn, FetchArgs } from '@reduxjs/toolkit/query'
import {
  fetchBaseQuery,
  type FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react'

export const extractApiErrorMessage = (
  data: unknown,
  fallback = 'Something went wrong'
): string => {
  if (typeof data !== 'object' || data === null) {
    return fallback
  }

  const payload = data as {
    message?: unknown
    error?: unknown
    detail?: unknown
    title?: unknown
    errors?: Record<string, unknown>
  }

  if (payload.errors && typeof payload.errors === 'object') {
    const firstMessages = Object.values(payload.errors)
      .flatMap((entry) => (Array.isArray(entry) ? entry : [entry]))
      .filter(
        (msg): msg is string => typeof msg === 'string' && msg.trim().length > 0
      )

    if (firstMessages.length > 0) {
      return firstMessages.join(' ')
    }
  }

  if (typeof payload.detail === 'string' && payload.detail.trim()) {
    return payload.detail
  }
  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message
  }
  if (typeof payload.error === 'string' && payload.error.trim()) {
    return payload.error
  }
  if (typeof payload.title === 'string' && payload.title.trim()) {
    return payload.title
  }

  return fallback
}

interface BaseQueryExtra {
  handleUnauthorized?: (error: unknown) => void | Promise<void>
}

export interface CustomFetchArgs extends FetchArgs {
  responseType?: ResponseType
}

export const getBaseQuery = (): BaseQueryFn<
  string | CustomFetchArgs,
  unknown,
  unknown,
  BaseQueryExtra,
  FetchBaseQueryMeta
> => {
  const defaultHeaders: Record<string, string> = {
    Accept: 'application/json, */*',
    'X-LANGUAGE': 'en',
  }

  const getBaseUrl = (endpoint: string) => {
    const baseUrlMap: Record<string, string | undefined> = {}
    return baseUrlMap[endpoint] || import.meta.env.VITE_API_URL || ''
  }

  const setAuthHeaders = (headers: Headers) => {
    const token = localStorage.getItem('token')
    if (token) headers.set('Authorization', `Bearer ${token}`)
    Object.entries(defaultHeaders).forEach(([k, v]) => headers.set(k, v))
    return headers
  }

  const parseResponseData = async (
    response: Response,
    responseType: ResponseType = RESPONSE_TYPE.JSON
  ) => {
    const ok = response.ok
    const contentType = response.headers?.get('content-type') || ''

    const asJSON = async () => {
      try {
        return await response.json()
      } catch {
        return null
      }
    }

    const handleBinaryResponse = async (handler: () => Promise<unknown>) => {
      return ok ? handler() : asJSON()
    }

    const binaryResponseTypes: readonly ResponseType[] = [
      RESPONSE_TYPE.BLOB,
      RESPONSE_TYPE.FILE_STREAM,
      RESPONSE_TYPE.FILE_BYTE,
    ]

    if (binaryResponseTypes.includes(responseType)) {
      return handleBinaryResponse(() => response.blob())
    }

    if (responseType === RESPONSE_TYPE.ARRAY_BUFFER) {
      return handleBinaryResponse(() => response.arrayBuffer())
    }

    if (responseType === RESPONSE_TYPE.TEXT) {
      return handleBinaryResponse(() => response.text())
    }

    if (
      contentType.includes('application/json') ||
      contentType.includes('application/problem+json')
    ) {
      return asJSON()
    }

    return response.text()
  }

  const sanitizeMeta = (meta?: FetchBaseQueryMeta) => {
    if (!meta?.request) return meta
    return {
      status: meta.response?.status,
      url: meta.request?.url,
      headers: Object.fromEntries(meta.response?.headers?.entries() || []),
    }
  }

  return async (args, api, extraOptions) => {
    const endpoint = typeof args === 'string' ? args : args.url
    const responseType =
      typeof args === 'string'
        ? RESPONSE_TYPE.JSON
        : (args.responseType ?? RESPONSE_TYPE.JSON)

    const baseQuery = fetchBaseQuery({
      baseUrl: getBaseUrl(endpoint),
      prepareHeaders: (headers) => setAuthHeaders(headers),
      responseHandler: (res) => parseResponseData(res, responseType),
    })

    const result = await baseQuery(args, api, extraOptions)

    if (result.error?.status === 401) {
      const extra = api.extra as BaseQueryExtra | undefined
      if (extra?.handleUnauthorized) {
        await extra.handleUnauthorized(result.error)
      }
    }

    return {
      ...result,
      meta: sanitizeMeta(result.meta) as unknown as FetchBaseQueryMeta,
    }
  }
}
