import { EmptyState, Screen } from '@/components/ui';
export default function SavedScreen() {
  return (
    <Screen>
      <EmptyState title="No saved salons" body="Save a salon to find it quickly later." />
    </Screen>
  );
}
