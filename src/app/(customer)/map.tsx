import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, View } from 'react-native';

import { DetailScreenSkeleton } from '@/components/discovery-skeletons';
import { ErrorState, Screen, Text } from '@/components/ui';
import { useNearbyStores } from '@/hooks/use-marketplace';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';
import type { StoreSummary } from '@/types/marketplace';

export default function ExploreMapScreen() {
  const query = useNearbyStores({ city: 'Mumbai' });
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState<StoreSummary>();
  const [position] = useState(() => new Animated.ValueXY());
  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 5 || Math.abs(gesture.dy) > 5,
      onPanResponderGrant: () => position.extractOffset(),
      onPanResponderMove: Animated.event([null, { dx: position.x, dy: position.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => position.flattenOffset(),
    }),
  );

  if (query.isPending) return <DetailScreenSkeleton />;
  if (query.isError)
    return <ErrorState title="Unable to load salons" onRetry={() => void query.refetch()} />;

  return (
    <Screen scroll={false} edges={['top', 'left', 'right']} contentStyle={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to list"
          onPress={() => router.back()}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons name="chevron-left" size={27} color={colors.offWhite} />
        </Pressable>
        <View style={styles.heading}>
          <Text variant="title">Explore map</Text>
          <Text variant="caption" color={colors.textSecondary}>
            {query.data.total} salons nearby
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="List view"
          onPress={() => router.back()}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons name="format-list-bulleted" size={23} color={colors.razorGold} />
        </Pressable>
      </View>

      <View style={styles.map}>
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.canvas,
            { transform: [...position.getTranslateTransform(), { scale: zoom }] },
          ]}
        >
          <View style={[styles.road, styles.roadOne]} />
          <View style={[styles.road, styles.roadTwo]} />
          <View style={[styles.road, styles.roadThree]} />
          {query.data.items.map((salon, index) => (
            <Pressable
              key={salon.id}
              accessibilityRole="button"
              accessibilityLabel={`Select ${salon.name}`}
              onPress={() => setSelected(salon)}
              style={[
                styles.pinWrap,
                { left: `${14 + ((index * 23) % 70)}%`, top: `${18 + ((index * 29) % 62)}%` },
              ]}
            >
              <View style={[styles.pin, selected?.id === salon.id && styles.pinSelected]}>
                <MaterialCommunityIcons name="content-cut" size={18} color={colors.obsidianMatte} />
              </View>
            </Pressable>
          ))}
        </Animated.View>

        <View style={styles.zoomControls}>
          <Pressable
            accessibilityLabel="Zoom in"
            onPress={() => setZoom((value) => Math.min(1.8, value + 0.2))}
            style={styles.zoomButton}
          >
            <MaterialCommunityIcons name="plus" size={22} color={colors.offWhite} />
          </Pressable>
          <Pressable
            accessibilityLabel="Zoom out"
            onPress={() => setZoom((value) => Math.max(0.8, value - 0.2))}
            style={styles.zoomButton}
          >
            <MaterialCommunityIcons name="minus" size={22} color={colors.offWhite} />
          </Pressable>
          <Pressable
            accessibilityLabel="Reset map"
            onPress={() => {
              position.setValue({ x: 0, y: 0 });
              setZoom(1);
            }}
            style={styles.zoomButton}
          >
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color={colors.razorGold} />
          </Pressable>
        </View>

        {selected ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${selected.name}`}
            onPress={() =>
              router.push({
                pathname: '/(customer)/stores/[salonId]',
                params: { salonId: selected.slug },
              })
            }
            style={styles.selectedCard}
          >
            <View style={styles.grow}>
              <Text variant="label" numberOfLines={1}>
                {selected.name}
              </Text>
              <Text variant="caption" color={colors.textSecondary}>
                {selected.location.area} · {selected.distanceKm ?? 'Nearby'} km
              </Text>
              <Text variant="caption" color={colors.razorGold}>
                ★ {selected.rating.toFixed(1)} · From ₹{selected.startingPrice}
              </Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={colors.razorGold} />
          </Pressable>
        ) : (
          <View style={styles.hint}>
            <Text variant="caption" color={colors.textSecondary}>
              Drag to move · pinch controls to zoom · tap a pin
            </Text>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing[3], paddingTop: spacing[3], paddingBottom: spacing[3] },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  heading: { flex: 1 },
  iconButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.deepSlate,
  },
  map: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: '#172027',
  },
  canvas: {
    position: 'absolute',
    width: '135%',
    height: '135%',
    left: '-17%',
    top: '-17%',
    backgroundColor: '#172027',
  },
  road: {
    position: 'absolute',
    width: '150%',
    height: 7,
    backgroundColor: '#39434A',
    borderWidth: 1,
    borderColor: '#4A555D',
  },
  roadOne: { top: '30%', left: '-20%', transform: [{ rotate: '17deg' }] },
  roadTwo: { top: '65%', left: '-20%', transform: [{ rotate: '-19deg' }] },
  roadThree: { top: '48%', left: '-22%', transform: [{ rotate: '73deg' }] },
  pinWrap: {
    position: 'absolute',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pin: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    borderWidth: 3,
    borderColor: colors.obsidianMatte,
    backgroundColor: colors.razorGold,
  },
  pinSelected: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.goldSoft },
  zoomControls: { position: 'absolute', top: spacing[3], right: spacing[3], gap: spacing[1] },
  zoomButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.medium,
    backgroundColor: 'rgba(18,20,20,0.92)',
  },
  selectedCard: {
    position: 'absolute',
    right: spacing[3],
    bottom: spacing[3],
    left: spacing[3],
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: 'rgba(18,20,20,0.96)',
  },
  hint: {
    position: 'absolute',
    right: spacing[3],
    bottom: spacing[3],
    left: spacing[3],
    alignItems: 'center',
    padding: spacing[2],
    borderRadius: radii.medium,
    backgroundColor: 'rgba(18,20,20,0.9)',
  },
  grow: { flex: 1, gap: spacing[1] },
});
