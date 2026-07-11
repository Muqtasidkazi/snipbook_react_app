import { tokenStore } from '@/auth/token-store';
import { environment } from '@/config/environment';
import type { ApiError, ApiResult } from '@/types/api';
import type { AuthSession } from '@/types/session';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  authenticated?: boolean;
};

type BackendEnvelope<T> = { success: true; data: T; requestId: string };

let refreshPromise: Promise<string | null> | null = null;
const requestTimeoutMs = 12_000;

async function fetchWithTimeout(input: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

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

async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    const tokens = await tokenStore.get();
    if (!tokens) return null;
    const response = await fetchWithTimeout(
      new URL('/api/v1/auth/sessions/refresh', environment.apiUrl).toString(),
      {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          refreshToken: tokens.refreshToken,
          deviceId: await import('@/auth/device-id').then(({ getDeviceId }) => getDeviceId()),
        }),
      },
    );
    if (!response.ok) {
      await tokenStore.clear();
      return null;
    }
    const payload = (await response.json()) as BackendEnvelope<AuthSession>;
    await tokenStore.set(payload.data.tokens);
    return payload.data.tokens.accessToken;
  })().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiResult<T>> {
  const requestId = makeRequestId();
  const { body, headers, authenticated = false, ...requestOptions } = options;

  const execute = async (accessToken?: string) =>
    fetchWithTimeout(new URL(path, environment.apiUrl).toString(), {
      ...requestOptions,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Request-ID': requestId,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });

  try {
    const storedTokens = authenticated ? await tokenStore.get() : null;
    let response = await execute(storedTokens?.accessToken);
    if (authenticated && response.status === 401 && storedTokens) {
      const accessToken = await refreshAccessToken();
      if (accessToken) response = await execute(accessToken);
    }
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
  } catch (cause) {
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message:
          cause instanceof Error && cause.name === 'AbortError'
            ? `The request to ${environment.apiUrl} timed out. Confirm the backend is running and this URL opens on your phone.`
            : `Unable to reach ${environment.apiUrl}. Confirm the phone and computer are on the same Wi-Fi.`,
        requestId,
        status: 0,
      },
    };
  }
}
