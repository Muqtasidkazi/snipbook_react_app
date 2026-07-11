import { router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SalonList } from '@/components/salon-list';
import { Badge, Button, Screen, Text } from '@/components/ui';
import { useSessionStore } from '@/stores/session-store';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

const categories = [
  { label: 'Haircut', category: 'hair', icon: 'content-cut' },
  { label: 'Beard', category: 'beard', icon: 'face-man-shimmer-outline' },
  { label: 'Hair spa', category: 'hair', icon: 'spa-outline' },
  { label: 'Massage', category: 'wellness', icon: 'hand-heart-outline' },
  { label: 'Facial', category: 'skin', icon: 'face-man-outline' },
] as const;
export default function CustomerHomeScreen() {
  const name = useSessionStore((state) => state.user?.displayName.split(' ')[0] ?? 'Guest');
  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.grow}>
          <Text variant="caption" color={colors.textSecondary}>
            Hello, {name} 👋
          </Text>
          <Text variant="title">What are you looking for?</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={styles.iconButton}
        >
          <MaterialCommunityIcons name="bell-outline" size={22} color={colors.offWhite} />
          <View style={styles.dot} />
        </Pressable>
      </View>
      <Pressable
        accessibilityRole="button"
        style={styles.search}
        onPress={() => router.push('/(customer)/explore')}
      >
        <MaterialCommunityIcons name="magnify" size={22} color={colors.textSecondary} />
        <Text color={colors.textSecondary}>Search for salon, service or barber</Text>
      </Pressable>
      <ImageBackground
        source={require('../../../assets/images/barber-profile.png')}
        resizeMode="cover"
        style={styles.offer}
      >
        <View style={styles.scrim} />
        <View style={styles.offerCopy}>
          <Badge label="FIRST BOOKING" tone="warning" />
          <Text variant="title">Get 20% OFF</Text>
          <Text variant="caption">Premium grooming near you</Text>
          <Button onPress={() => router.push('/(customer)/explore')}>Book now</Button>
        </View>
      </ImageBackground>
      <View style={styles.sectionHeader}>
        <Text variant="title">Top categories</Text>
        <Text variant="caption" color={colors.razorGold}>
          View all
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map((category) => (
          <Pressable
            key={category.label}
            accessibilityRole="button"
            onPress={() =>
              router.push({
                pathname: '/(customer)/explore',
                params: { category: category.category },
              })
            }
            style={styles.category}
          >
            <View style={styles.categoryIcon}>
              <MaterialCommunityIcons name={category.icon} size={24} color={colors.razorGold} />
            </View>
            <Text variant="caption">{category.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.sectionHeader}>
        <Text variant="title">Nearby salons</Text>
        <Pressable onPress={() => router.push('/(customer)/explore')}>
          <Text variant="caption" color={colors.razorGold}>
            See all
          </Text>
        </Pressable>
      </View>
      <SalonList />
    </Screen>
  );
}
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  grow: { flex: 1, gap: spacing[1] },
  iconButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    backgroundColor: colors.deepSlate,
  },
  dot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.razorGold,
  },
  search: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    paddingHorizontal: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.medium,
    backgroundColor: colors.deepSlate,
  },
  offer: {
    minHeight: 184,
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: radii.large,
  },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,8,10,0.48)' },
  offerCopy: { width: '62%', gap: spacing[2], padding: spacing[4] },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categories: { gap: spacing[3], paddingRight: spacing[4] },
  category: { width: 68, alignItems: 'center', gap: spacing[2] },
  categoryIcon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.medium,
    backgroundColor: colors.deepSlate,
  },
});
