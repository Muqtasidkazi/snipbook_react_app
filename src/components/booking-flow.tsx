import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Card, LoadingSkeleton, Text } from '@/components/ui';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

export function BookingHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.header}>
      <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={styles.back}>
        <MaterialCommunityIcons name="chevron-left" size={27} color={colors.offWhite} />
      </Pressable>
      <View style={styles.grow}>
        <Text variant="title">{title}</Text>
        {subtitle ? (
          <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export function BookingProgress({ step }: { step: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressLabels}>
        <Text variant="caption" color={colors.razorGold}>
          Step {step} of 5
        </Text>
        <Text variant="caption" color={colors.textSecondary}>
          Booking
        </Text>
      </View>
      <View style={styles.progress}>
        {Array.from({ length: 5 }).map((_, index) => (
          <View
            key={index}
            style={[styles.progressSegment, index < step ? styles.progressActive : undefined]}
          />
        ))}
      </View>
    </View>
  );
}

export function BookingScreenLoader({
  title = 'Preparing your booking',
  body = 'Finding salon details and live appointment options.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <View style={styles.loaderShell}>
      <View style={styles.loaderOrb}>
        <MaterialCommunityIcons name="content-cut" size={34} color={colors.obsidianMatte} />
      </View>
      <ActivityIndicator color={colors.razorGold} />
      <Text variant="title" style={styles.loaderTitle}>
        {title}
      </Text>
      <Text color={colors.textSecondary} style={styles.loaderBody}>
        {body}
      </Text>
      <View style={styles.skeletonStack}>
        <LoadingSkeleton width="86%" height={14} />
        <LoadingSkeleton width="64%" height={14} />
        <LoadingSkeleton width="74%" height={14} />
      </View>
    </View>
  );
}

export function BookingInfoCard({ children }: PropsWithChildren) {
  return <Card style={styles.infoCard}>{children}</Card>;
}

export function BookingBottomBar({ children }: PropsWithChildren) {
  return <View style={styles.bottomBar}>{children}</View>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  back: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.deepSlate,
  },
  grow: { flex: 1, minWidth: 0, gap: spacing[1] },
  progressWrap: { gap: spacing[2] },
  progressLabels: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[2],
  },
  progress: { flexDirection: 'row', gap: spacing[2] },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.border,
  },
  progressActive: { backgroundColor: colors.razorGold },
  loaderShell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
    padding: spacing[5],
  },
  loaderOrb: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 38,
    backgroundColor: colors.razorGold,
    shadowColor: colors.razorGold,
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },
  loaderTitle: { textAlign: 'center' },
  loaderBody: { textAlign: 'center' },
  skeletonStack: {
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
    gap: spacing[2],
    marginTop: spacing[2],
  },
  infoCard: { padding: spacing[4], gap: spacing[2] },
  bottomBar: {
    gap: spacing[2],
    paddingTop: spacing[2],
    paddingBottom: spacing[2],
  },
});
