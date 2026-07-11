import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, ImageBackground, Pressable, StyleSheet, View } from 'react-native';

import { DetailScreenSkeleton } from '@/components/discovery-skeletons';
import { Badge, Button, Card, Chip, ErrorState, Screen, Text } from '@/components/ui';
import { useBarberDetails, useStoreDetails } from '@/hooks/use-marketplace';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

export default function BarberProfileScreen() {
  const { barberId, salonId } = useLocalSearchParams<{ barberId: string; salonId: string }>();
  const barberQuery = useBarberDetails(salonId, barberId);
  const storeQuery = useStoreDetails(salonId);
  if (barberQuery.isPending || storeQuery.isPending) return <DetailScreenSkeleton />;
  if (barberQuery.isError || storeQuery.isError)
    return (
      <ErrorState
        title="Unable to open barber profile"
        onRetry={() => {
          void barberQuery.refetch();
          void storeQuery.refetch();
        }}
      />
    );
  const barber = barberQuery.data;
  const store = storeQuery.data;
  if (!barber) return <ErrorState title="Barber profile not found" />;

  return (
    <Screen contentStyle={styles.screenContent}>
      <View style={styles.navigation}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.navButton}
        >
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.offWhite} />
        </Pressable>
        <Text variant="label" style={styles.navigationTitle} numberOfLines={1}>
          Barber Profile
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Save barber"
          style={styles.navButton}
        >
          <MaterialCommunityIcons name="heart-outline" size={21} color={colors.offWhite} />
        </Pressable>
      </View>
      <ImageBackground
        source={
          barber.avatarUrl
            ? { uri: barber.avatarUrl }
            : require('../../../../assets/images/barber-profile.png')
        }
        resizeMode="cover"
        style={styles.hero}
      >
        <View style={styles.scrim} />
        <View style={styles.heroCopy}>
          <Badge label="TOP PROFESSIONAL" tone="warning" />
        </View>
      </ImageBackground>
      <View style={styles.identity}>
        <Text variant="title">{barber.displayName}</Text>
        <Text variant="label" color={colors.razorGold}>
          {barber.title}
        </Text>
        <Text variant="caption" color={colors.textSecondary}>
          {store.name}
        </Text>
      </View>
      <View style={styles.stats}>
        <Card style={styles.stat}>
          <Text variant="title" color={colors.razorGold}>
            ★ {barber.rating.toFixed(1)}
          </Text>
          <Text variant="caption" color={colors.textSecondary}>
            {barber.reviewCount} reviews
          </Text>
        </Card>
        <Card style={styles.stat}>
          <Text variant="title" color={colors.razorGold}>
            {barber.specialties.length}
          </Text>
          <Text variant="caption" color={colors.textSecondary}>
            Specialties
          </Text>
        </Card>
        <Card style={styles.stat}>
          <Text variant="title" color={colors.razorGold}>
            5+
          </Text>
          <Text variant="caption" color={colors.textSecondary}>
            Years
          </Text>
        </Card>
      </View>
      <Card>
        <Text variant="title">About me</Text>
        <Text color={colors.textSecondary}>{barber.bio}</Text>
        <View style={styles.chips}>
          {barber.specialties.map((specialty) => (
            <Chip key={specialty} selected>
              {specialty}
            </Chip>
          ))}
        </View>
      </Card>
      <View style={styles.section}>
        <Text variant="title">Services by {barber.displayName.split(' ')[0]}</Text>
        {store.services.map((service) => (
          <Card key={service.id}>
            <View style={styles.serviceRow}>
              <View style={styles.grow}>
                <Text variant="label">{service.name}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {service.durationMinutes} min · {service.category}
                </Text>
              </View>
              <Text variant="label" color={colors.razorGold}>
                ₹{service.price}
              </Text>
            </View>
          </Card>
        ))}
      </View>
      <Button
        onPress={() =>
          Alert.alert(
            'Booking UI next',
            `${barber.displayName} and ${store.name} will be preselected in Slice 3.`,
          )
        }
      >
        Book with {barber.displayName.split(' ')[0]}
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  navigation: { minHeight: touchTarget.minimum, flexDirection: 'row', alignItems: 'center' },
  navigationTitle: { flex: 1, textAlign: 'center' },
  navButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    backgroundColor: colors.deepSlate,
  },
  hero: {
    minHeight: 250,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: radii.large,
  },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,8,10,0.42)' },
  heroCopy: { alignItems: 'flex-start', gap: spacing[2], padding: spacing[4] },
  identity: { alignItems: 'center', gap: spacing[1] },
  stats: { flexDirection: 'row', gap: spacing[3] },
  stat: { flex: 1, alignItems: 'center', padding: spacing[3] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
  section: { gap: spacing[3] },
  serviceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  grow: { flex: 1, gap: spacing[1] },
});
