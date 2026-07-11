import { apiRequest } from './client';
import type { AvailabilityDay } from '@/types/availability';

export async function getAvailability(
  storeId: string,
  serviceId: string,
  barberId: string,
  date: string,
): Promise<AvailabilityDay> {
  const query = new URLSearchParams({ serviceId, barberId, date }).toString();
  const result = await apiRequest<AvailabilityDay>(
    `/api/v1/availability/stores/${encodeURIComponent(storeId)}/slots?${query}`,
  );
  if (!result.success) throw result.error;
  return result.data;
}
