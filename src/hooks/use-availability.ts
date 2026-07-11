import { useQuery } from '@tanstack/react-query';
import { getAvailability } from '@/api/availability';
import { queryKeys } from '@/api/query-keys';

export function useAvailability(
  storeId?: string,
  serviceId?: string,
  barberId?: string,
  date?: string,
) {
  return useQuery({
    queryKey: queryKeys.availability.day(
      storeId ?? '',
      serviceId ?? '',
      barberId ?? '',
      date ?? '',
    ),
    queryFn: () => getAvailability(storeId!, serviceId!, barberId!, date!),
    enabled: Boolean(storeId && serviceId && barberId && date),
  });
}
