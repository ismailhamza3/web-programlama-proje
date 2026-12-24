import type { ApiFailure } from '~/types'

export class ApiClientError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
  ) {
    super(message)
    this.name = 'ApiClientError'
  }
}

type Params = Record<string, string | number | boolean | undefined | null>

/** Express API'ye tipli istek atan ince bir sarmalayıcı. */
export function useApi() {
  const base = useRuntimeConfig().public.apiBase

  async function get<T>(path: string, params?: Params): Promise<T> {
    const query: Record<string, string | number | boolean> = {}
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== null && v !== '') query[k] = v
      }
    }
    try {
      return await $fetch<T>(`${base}${path}`, { query })
    } catch (err) {
      const e = err as { statusCode?: number; status?: number; data?: ApiFailure }
      const status = e.statusCode ?? e.status ?? 0
      if (e.data && e.data.success === false) {
        throw new ApiClientError(e.data.error.message, status, e.data.error.code)
      }
      throw new ApiClientError('Sunucuya ulaşılamadı. API çalışıyor mu? (npm run api)', status, 'NETWORK_ERROR')
    }
  }

  return { get }
}
