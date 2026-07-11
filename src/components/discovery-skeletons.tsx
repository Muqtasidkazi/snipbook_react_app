import { StyleSheet, View } from 'react-native';
import { Card, LoadingSkeleton, Screen } from '@/components/ui';
import { spacing } from '@/theme/tokens';

export function SalonListSkeleton() {
  return (
    <View accessibilityLabel="Loading salons" style={styles.list}>
      {[0, 1, 2].map((item) => (
        <View key={item} style={styles.row}>
          <LoadingSkeleton width={88} height={96} />
          <View style={styles.copy}>
            <LoadingSkeleton width="72%" height={18} />
            <LoadingSkeleton width="55%" height={14} />
            <LoadingSkeleton width="84%" height={14} />
            <LoadingSkeleton width="45%" height={24} />
          </View>
        </View>
      ))}
    </View>
  );
}

export function DetailScreenSkeleton() {
  return (
    <Screen>
      <LoadingSkeleton width="100%" height={44} />
      <LoadingSkeleton width="100%" height={260} />
      <Card>
        <LoadingSkeleton width="68%" height={24} />
        <LoadingSkeleton width="100%" height={16} />
        <LoadingSkeleton width="92%" height={16} />
      </Card>
      <Card>
        <LoadingSkeleton width="45%" height={22} />
        <LoadingSkeleton width="100%" height={56} />
        <LoadingSkeleton width="100%" height={56} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing[3] },
  row: { minHeight: 112, flexDirection: 'row', gap: spacing[3], padding: spacing[2] },
  copy: { flex: 1, justifyContent: 'center', gap: spacing[2] },
});
