import { discoverStores, getBarberDetail, getStoreDetail } from '@/api/marketplace';
import { environment } from '@/config/environment';
import type { BarberProfile, DiscoveryFilters, StoreDetail, StorePage } from '@/types/marketplace';

export interface MarketplaceService {
  nearbyStores(filters?: DiscoveryFilters): Promise<StorePage>;
  storeDetails(idOrSlug: string): Promise<StoreDetail>;
  barberDetails(storeId: string, barberId: string): Promise<BarberProfile | undefined>;
}

const restAdapter: MarketplaceService = {
  nearbyStores: discoverStores,
  storeDetails: getStoreDetail,
  barberDetails: getBarberDetail,
};

const mockAdapter: MarketplaceService = {
  async nearbyStores() {
    return { items: [], page: 1, limit: 20, total: 0, hasNextPage: false };
  },
  async storeDetails(idOrSlug) {
    throw new Error(`No mock store exists for ${idOrSlug}`);
  },
  async barberDetails() {
    return undefined;
  },
};

export const marketplaceService = environment.dataSource === 'mock' ? mockAdapter : restAdapter;
