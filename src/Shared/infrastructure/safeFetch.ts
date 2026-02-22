import type { z } from 'zod'

import { PinoLogger } from '@/Shared/infrastructure/PinoLogger'

export class HttpError {
  constructor(readonly response: Response) {}
}

export class JsonError {
  constructor(
    readonly response: Response,
    readonly error: unknown,
  ) {}
}

export class FetchSchemaError {
  constructor(
    readonly error: z.ZodError<unknown>,
    readonly data: unknown,
  ) {}
}

export const safeFetch = async <T>(
  schema: z.Schema<T>,
  input: RequestInfo,
  init?: RequestInit,
): Promise<T> => {
  const response = await fetch(input, init)
  if (!response.ok) {
    const error = new HttpError(response)
    PinoLogger.error({
      msg: 'HTTP error in safeFetch',
      err: error,
      url: typeof input === 'string' ? input : input.toString(),
      status: response.status,
      statusText: response.statusText,
    })
    throw error
  }
  const data = await response.json().catch(error => {
    const jsonError = new JsonError(response, error)
    PinoLogger.error({
      msg: 'JSON parsing error in safeFetch',
      err: jsonError,
      url: typeof input === 'string' ? input : input.toString(),
      status: response.status,
    })
    throw jsonError
  })
  const result = schema.safeParse(data)
  if (!result.success) {
    const schemaError = new FetchSchemaError(result.error, data)
    PinoLogger.error({
      msg: 'Schema validation error in safeFetch',
      err: schemaError,
      url: typeof input === 'string' ? input : input.toString(),
      zodErrors: result.error.issues,
    })
    throw schemaError
  }
  return result.data
}
