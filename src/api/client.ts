import { environment } from '@/config/environment';
import type { ApiError, ApiResult } from '@/types/api';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

function makeRequestId(): string {
  return `snipbook-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeError(value: unknown, status: number, requestId: string): ApiError {
  if (value && typeof value === 'object' && 'message' in value) {
    const error = value as Record<string, unknown>;
    return {
      code: typeof error.code === 'string' ? error.code : 'API_ERROR',
      message: typeof error.message === 'string' ? error.message : 'The request failed.',
      requestId,
      status,
      ...(error.details && typeof error.details === 'object'
        ? { details: error.details as Record<string, unknown> }
        : {}),
    };
  }

  return { code: 'API_ERROR', message: 'The request failed.', requestId, status };
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiResult<T>> {
  const requestId = makeRequestId();
  const { body, headers, ...requestOptions } = options;

  try {
    const response = await fetch(new URL(path, environment.apiUrl).toString(), {
      ...requestOptions,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Request-ID': requestId,
        ...headers,
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const payload: unknown = await response.json().catch(() => null);
    const responseRequestId = response.headers.get('x-request-id') ?? requestId;

    if (!response.ok) {
      const source =
        payload && typeof payload === 'object' && 'error' in payload ? payload.error : payload;
      return { success: false, error: normalizeError(source, response.status, responseRequestId) };
    }

    const data =
      payload && typeof payload === 'object' && 'data' in payload
        ? (payload as { data: T }).data
        : (payload as T);
    return { success: true, data, requestId: responseRequestId };
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: error instanceof Error ? error.message : 'Unable to reach the server.',
        requestId,
        status: 0,
      },
    };
  }
}
