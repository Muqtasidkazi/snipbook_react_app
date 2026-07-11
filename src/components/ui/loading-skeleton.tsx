import { StyleSheet, View } from 'react-native';
import { colors, radii } from '@/theme/tokens';
export function LoadingSkeleton({
  width = '100%',
  height = 16,
}: {
  width?: number | `${number}%`;
  height?: number;
}) {
  return <View accessibilityLabel="Loading content" style={[styles.base, { width, height }]} />;
}
const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    borderRadius: radii.small,
    backgroundColor: colors.deepSlate,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
