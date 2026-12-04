export const REQUEST_METHOD = {
  GET: 'GET',
  PUT: 'PUT',
  POST: 'POST',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  MULTIPART: 'MULTIPART',
} as const

export const RESPONSE_TYPE = {
  JSON: 'json',
  TEXT: 'text',
  BLOB: 'blob',
  FILE_STREAM: 'file_stream',
  ARRAY_BUFFER: 'array_buffer',
  FILE_BYTE: 'file_byte',
} as const

export type ResponseType = (typeof RESPONSE_TYPE)[keyof typeof RESPONSE_TYPE]

export interface CustomLoaderProps {
  isOpen?: boolean
  infoText?: string
}

