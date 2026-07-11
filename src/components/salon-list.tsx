import { marketplaceErrorMessage } from '@/api/marketplace';
import { EmptyState, ErrorState, Text } from '@/components/ui';
import { useNearbyStores } from '@/hooks/use-marketplace';
import type { DiscoveryFilters } from '@/types/marketplace';
import { SalonCard } from './salon-card';
import { SalonListSkeleton } from './discovery-skeletons';

export function SalonList({ filters = {} }: { filters?: DiscoveryFilters }) {
  const query = useNearbyStores(filters);

  if (query.isPending) return <SalonListSkeleton />;
  if (query.isError) {
    return (
      <ErrorState
        title={marketplaceErrorMessage(query.error)}
        onRetry={() => void query.refetch()}
      />
    );
  }
  if (!query.data.items.length) {
    return <EmptyState title="No salons found" body="Try another city, area or filter." />;
  }
  return (
    <>
      <Text variant="label">{query.data.total} salons found</Text>
      {query.data.items.map((salon) => (
        <SalonCard key={salon.id} salon={salon} />
      ))}
    </>
  );
}
