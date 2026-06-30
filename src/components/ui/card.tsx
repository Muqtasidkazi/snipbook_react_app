import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, radii, shadows, spacing } from '@/theme/tokens';

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[3],
    padding: spacing[5],
    borderWidth: 1,
    borderColor: colors.graphite,
    borderRadius: radii.large,
    backgroundColor: colors.charcoal,
    ...shadows.card,
  },
});
