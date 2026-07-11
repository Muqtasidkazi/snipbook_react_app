import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/query-keys';
import { marketplaceService } from '@/services/marketplace';
import type { DiscoveryFilters } from '@/types/marketplace';

export function useNearbyStores(filters: DiscoveryFilters = {}) {
  return useQuery({
    queryKey: queryKeys.marketplace.stores(filters),
    queryFn: () => marketplaceService.nearbyStores(filters),
  });
}
export function useStoreDetails(idOrSlug: string) {
  return useQuery({
    queryKey: queryKeys.marketplace.store(idOrSlug),
    queryFn: () => marketplaceService.storeDetails(idOrSlug),
    enabled: Boolean(idOrSlug),
  });
}
export function useBarberDetails(storeId: string, barberId: string) {
  return useQuery({
    queryKey: queryKeys.marketplace.barber(storeId, barberId),
    queryFn: () => marketplaceService.barberDetails(storeId, barberId),
    enabled: Boolean(storeId && barberId),
  });
}
