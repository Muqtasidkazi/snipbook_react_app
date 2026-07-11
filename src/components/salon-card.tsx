import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { Badge, Text } from '@/components/ui';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';
import type { StoreSummary } from '@/types/marketplace';

export function SalonCard({ salon }: { salon: StoreSummary }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${salon.name}`}
      onPress={() =>
        router.push({ pathname: '/(customer)/stores/[salonId]', params: { salonId: salon.slug } })
      }
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <View style={styles.imageWrap}>
          <Image
            source={
              salon.heroImageUrl
                ? { uri: salon.heroImageUrl }
                : require('../../assets/images/salon-hero.png')
            }
            resizeMode="cover"
            style={styles.image}
          />
          <View style={styles.badge}>
            <Badge
              label={salon.isOpen ? 'OPEN' : 'CLOSED'}
              tone={salon.isOpen ? 'success' : 'error'}
            />
          </View>
        </View>
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text variant="label" numberOfLines={1} style={styles.grow}>
              {salon.name}
            </Text>
          </View>
          <View style={styles.inline}>
            <MaterialCommunityIcons name="star" size={15} color={colors.razorGold} />
            <Text variant="caption" color={colors.razorGold}>
              {salon.rating.toFixed(1)}
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              ({salon.reviewCount})
            </Text>
          </View>
          <View style={styles.inline}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={15}
              color={colors.textSecondary}
            />
            <Text
              variant="caption"
              color={colors.textSecondary}
              numberOfLines={1}
              style={styles.grow}
            >
              {salon.location.area}, {salon.location.city}
            </Text>
          </View>
          <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
            {salon.categories.slice(0, 3).join('  ·  ')}
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <View>
          <Text variant="caption" color={colors.textSecondary}>
            Starting from
          </Text>
          <Text variant="label" color={colors.razorGold}>
            ₹{salon.startingPrice}
          </Text>
        </View>
        <Text variant="caption" color={colors.razorGold}>
          {salon.distanceKm !== undefined ? `${salon.distanceKm} km away` : 'View salon'} ›
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    minWidth: 0,
    padding: spacing[3],
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  body: { minWidth: 0, flexDirection: 'row', gap: spacing[3] },
  imageWrap: { width: 104, height: 118 },
  image: {
    width: 104,
    height: 118,
    borderRadius: radii.medium,
    backgroundColor: colors.obsidianMatte,
  },
  badge: {
    position: 'absolute',
    left: spacing[1],
    bottom: spacing[1],
    transform: [{ scale: 0.82 }],
  },
  content: { flex: 1, minWidth: 0, gap: spacing[2] },
  titleRow: { flexDirection: 'row', gap: spacing[2], alignItems: 'center' },
  inline: { flexDirection: 'row', alignItems: 'center', gap: spacing[1] },
  grow: { flex: 1 },
  footer: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing[3],
    paddingTop: spacing[2],
  },
});
