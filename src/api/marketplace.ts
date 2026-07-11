import { apiRequest } from './client';
import type { ApiError } from '@/types/api';
import type { BarberProfile, DiscoveryFilters, StoreDetail, StorePage } from '@/types/marketplace';

function queryString(filters: DiscoveryFilters): string {
  const entries = Object.entries(filters).filter(
    ([, value]) => value !== undefined && value !== '',
  );
  if (!entries.length) return '';
  return `?${entries
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')}`;
}

async function unwrap<T>(request: ReturnType<typeof apiRequest<T>>): Promise<T> {
  const result = await request;
  if (!result.success) throw result.error;
  return result.data;
}

export function discoverStores(filters: DiscoveryFilters = {}): Promise<StorePage> {
  return unwrap(apiRequest<StorePage>(`/api/v1/marketplace/stores${queryString(filters)}`));
}

export function getStoreDetail(idOrSlug: string): Promise<StoreDetail> {
  return unwrap(
    apiRequest<StoreDetail>(`/api/v1/marketplace/stores/${encodeURIComponent(idOrSlug)}`),
  );
}

export function getBarberDetail(idOrSlug: string, barberId: string): Promise<BarberProfile> {
  return unwrap(
    apiRequest<BarberProfile>(
      `/api/v1/marketplace/stores/${encodeURIComponent(idOrSlug)}/barbers/${encodeURIComponent(barberId)}`,
    ),
  );
}

export function marketplaceErrorMessage(error: unknown): string {
  return (error as ApiError | undefined)?.message ?? 'Unable to load salons.';
}
