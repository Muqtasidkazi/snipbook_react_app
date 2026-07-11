import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radii, spacing, touchTarget } from '@/theme/tokens';
import { Screen, Text } from './ui';

export function AuthFormLayout({
  title,
  body,
  error,
  onBack,
  children,
}: PropsWithChildren<{ title: string; body: string; error?: string | null; onBack?: () => void }>) {
  return (
    <Screen contentStyle={styles.screen}>
      <View style={styles.topBar}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            hitSlop={8}
            style={styles.back}
          >
            <Ionicons name="chevron-back" size={24} color={colors.offWhite} />
          </Pressable>
        ) : (
          <View style={styles.back} />
        )}
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Ionicons name="cut-outline" size={18} color={colors.obsidianMatte} />
          </View>
          <Text variant="label" color={colors.razorGold}>
            SNIPBOOK
          </Text>
        </View>
        <View style={styles.back} />
      </View>
      <View style={styles.hero}>
        <Text variant="title">{title}</Text>
        <Text variant="caption" color={colors.textSecondary}>
          {body}
        </Text>
      </View>
      <View style={styles.formCard}>
        {error ? (
          <Text variant="caption" color={colors.danger}>
            {error}
          </Text>
        ) : null}
        {children}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[2],
    paddingBottom: spacing[4],
    gap: spacing[2],
  },
  topBar: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { gap: spacing[1], paddingVertical: spacing[1] },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  brandMark: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.gold,
  },
  formCard: {
    gap: spacing[2],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
});
