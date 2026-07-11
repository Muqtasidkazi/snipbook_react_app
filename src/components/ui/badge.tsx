import { StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '@/theme/tokens';
import { Text } from './text';

type Tone = 'neutral' | 'success' | 'warning' | 'error';
export function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return (
    <View accessibilityRole="text" style={[styles.base, styles[tone]]}>
      <Text variant="caption" color={tone === 'warning' ? colors.obsidianMatte : colors.offWhite}>
        {label}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: radii.pill,
  },
  neutral: { backgroundColor: colors.deepSlate, borderWidth: 1, borderColor: colors.border },
  success: { backgroundColor: colors.success },
  warning: { backgroundColor: colors.warning },
  error: { backgroundColor: colors.error },
});
