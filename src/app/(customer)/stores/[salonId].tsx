import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ImageBackground, Pressable, Share, StyleSheet, View } from 'react-native';

import { marketplaceErrorMessage } from '@/api/marketplace';
import { DetailScreenSkeleton } from '@/components/discovery-skeletons';
import { Badge, Button, Card, ErrorState, Screen, Text } from '@/components/ui';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

type DetailTab = 'Overview' | 'Services' | 'Team' | 'Reviews';
const tabs: DetailTab[] = ['Overview', 'Services', 'Team', 'Reviews'];

export default function SalonDetailScreen() {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('Overview');
  const [bookingLoading, setBookingLoading] = useState(false);
  const { salonId } = useLocalSearchParams<{ salonId: string }>();
  const query = useStoreDetails(salonId);

  if (query.isPending) return <DetailScreenSkeleton />;
  if (query.isError)
    return (
      <ErrorState
        title={marketplaceErrorMessage(query.error)}
        onRetry={() => void query.refetch()}
      />
    );

  const salon = query.data;
  return (
    <Screen contentStyle={styles.screenContent}>
      <View style={styles.navigation}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.navButton}
        >
          <MaterialCommunityIcons name="chevron-left" size={27} color={colors.offWhite} />
        </Pressable>
        <Text variant="label" numberOfLines={1} style={styles.navigationTitle}>
          {salon.name}
        </Text>
        <View style={styles.navigationActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Save salon"
            onPress={() => setSaved((value) => !value)}
            style={styles.navButton}
          >
            <MaterialCommunityIcons
              name={saved ? 'heart' : 'heart-outline'}
              size={21}
              color={saved ? colors.gold : colors.offWhite}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Share salon"
            onPress={() => void Share.share({ message: `${salon.name} · ${salon.location.area}` })}
            style={styles.navButton}
          >
            <MaterialCommunityIcons
              name="share-variant-outline"
              size={20}
              color={colors.offWhite}
            />
          </Pressable>
        </View>
      </View>

      <ImageBackground
        source={
          salon.heroImageUrl
            ? { uri: salon.heroImageUrl }
            : require('../../../../assets/images/salon-hero.png')
        }
        resizeMode="cover"
        style={styles.hero}
      >
        <View style={styles.scrim} />
        <View style={styles.heroCopy}>
          <Badge
            label={salon.isOpen ? 'OPEN NOW' : 'CLOSED'}
            tone={salon.isOpen ? 'success' : 'error'}
          />
          <Text variant="title">{salon.name}</Text>
          <Text variant="caption" color={colors.textSecondary}>
            {salon.location.addressLine}, {salon.location.area}
          </Text>
          <View style={styles.inline}>
            <MaterialCommunityIcons name="star" size={16} color={colors.razorGold} />
            <Text variant="label" color={colors.razorGold}>
              {salon.rating.toFixed(1)}
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              ({salon.reviewCount} reviews)
            </Text>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
          >
            <Text
              variant="caption"
              color={activeTab === tab ? colors.razorGold : colors.textSecondary}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {activeTab === 'Overview' ? (
        <View style={styles.section}>
          <Text variant="title">About this salon</Text>
          <Text color={colors.textSecondary}>{salon.description}</Text>
          <Card>
            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="clock-outline" size={20} color={colors.razorGold} />
              <View style={styles.grow}>
                <Text variant="label">Opening hours</Text>
                {salon.openingHours.map((hours) => (
                  <Text key={hours} variant="caption" color={colors.textSecondary}>
                    {hours}
                  </Text>
                ))}
              </View>
            </View>
            <View style={styles.infoRow}>
              <MaterialCommunityIcons
                name="map-marker-outline"
                size={20}
                color={colors.razorGold}
              />
              <View style={styles.grow}>
                <Text variant="label">Location</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {salon.location.addressLine}, {salon.location.area}, {salon.location.city}
                </Text>
              </View>
            </View>
          </Card>
          <Text variant="title">Amenities</Text>
          <View style={styles.amenities}>
            {salon.amenities.map((item) => (
              <View key={item} style={styles.amenity}>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={16}
                  color={colors.success}
                />
                <Text variant="caption">{item}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {activeTab === 'Services' ? (
        <View style={styles.section}>
          {salon.services.map((service) => (
            <Card key={service.id}>
              <View style={styles.serviceRow}>
                <View style={styles.grow}>
                  <Text variant="label">{service.name}</Text>
                  <Text variant="caption" color={colors.textSecondary}>
                    {service.description}
                  </Text>
                  <Text variant="caption" color={colors.textSecondary}>
                    {service.durationMinutes} min
                  </Text>
                </View>
                <Text variant="label" color={colors.razorGold}>
                  ₹{service.price}
                </Text>
              </View>
            </Card>
          ))}
        </View>
      ) : null}

      {activeTab === 'Team' ? (
        <View style={styles.section}>
          {salon.barbers.map((barber) => (
            <Pressable
              key={barber.id}
              onPress={() =>
                router.push({
                  pathname: '/(customer)/barbers/[barberId]',
                  params: { barberId: barber.id, salonId: salon.slug },
                })
              }
              style={styles.barberCard}
            >
              <Image
                source={
                  barber.avatarUrl
                    ? { uri: barber.avatarUrl }
                    : require('../../../../assets/images/barber-profile.png')
                }
                style={styles.avatar}
              />
              <View style={styles.grow}>
                <Text variant="label">{barber.displayName}</Text>
                <Text variant="caption" color={colors.razorGold}>
                  {barber.title} · ★ {barber.rating.toFixed(1)}
                </Text>
                <Text variant="caption" color={colors.textSecondary} numberOfLines={2}>
                  {barber.specialties.join(' · ')}
                </Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={23} color={colors.razorGold} />
            </Pressable>
          ))}
        </View>
      ) : null}

      {activeTab === 'Reviews' ? (
        <Card>
          <Text variant="title">Guest reviews</Text>
          <Text color={colors.textSecondary}>
            {salon.reviewCount} verified reviews · {salon.rating.toFixed(1)} average rating
          </Text>
          <Text>“Premium service, clean space and an excellent team.”</Text>
        </Card>
      ) : null}

      <Button
        loading={bookingLoading}
        onPress={() => {
          setBookingLoading(true);
          router.push({ pathname: '/(customer)/book/start', params: { salonId: salon.slug } });
        }}
      >
        Book an appointment
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  navigation: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  navigationTitle: { flex: 1, textAlign: 'center' },
  navigationActions: { flexDirection: 'row', gap: spacing[1] },
  navButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.deepSlate,
  },
  hero: {
    minHeight: 230,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: radii.large,
  },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,8,10,0.46)' },
  heroCopy: { alignItems: 'flex-start', gap: spacing[1], padding: spacing[4] },
  inline: { flexDirection: 'row', alignItems: 'center', gap: spacing[1] },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: { flex: 1, minHeight: touchTarget.minimum, alignItems: 'center', justifyContent: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: colors.razorGold },
  section: { gap: spacing[3] },
  grow: { flex: 1, minWidth: 0, gap: spacing[1] },
  infoRow: { flexDirection: 'row', gap: spacing[3], marginBottom: spacing[3] },
  amenities: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
  amenity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    padding: spacing[2],
    borderRadius: radii.medium,
    backgroundColor: colors.deepSlate,
  },
  serviceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  barberCard: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: radii.medium,
    backgroundColor: colors.obsidianMatte,
  },
});
