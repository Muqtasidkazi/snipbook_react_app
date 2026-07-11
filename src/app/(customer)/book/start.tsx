import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import {
  BookingBottomBar,
  BookingHeader,
  BookingProgress,
  BookingScreenLoader,
} from '@/components/booking-flow';
import { Button, Card, Chip, ErrorState, Screen, Text } from '@/components/ui';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { useBookingDraftStore } from '@/stores/booking-draft-store';
import { colors, radii, spacing } from '@/theme/tokens';

export default function StartBookingScreen() {
  const { salonId } = useLocalSearchParams<{ salonId: string }>();
  const storeQuery = useStoreDetails(salonId);
  const draft = useBookingDraftStore();
  const [serviceId, setServiceId] = useState(draft.serviceIds[0] ?? '');
  const [barberId, setBarberId] = useState(draft.professionalId ?? '');
  const [continuing, setContinuing] = useState(false);

  if (storeQuery.isPending) {
    return (
      <Screen scroll={false}>
        <BookingScreenLoader
          title="Opening booking desk"
          body="Loading services, prices and available professionals."
        />
      </Screen>
    );
  }

  if (storeQuery.isError) {
    return (
      <Screen>
        <ErrorState title="Unable to prepare booking" onRetry={() => void storeQuery.refetch()} />
      </Screen>
    );
  }

  const store = storeQuery.data;
  const selectedService = store.services.find((service) => service.id === serviceId);

  const continueToAddOns = () => {
    if (!serviceId || !barberId) return;
    setContinuing(true);
    draft.updateDraft({
      storeSlug: salonId,
      branchId: store.id,
      serviceIds: [serviceId],
      professionalId: barberId,
      startsAt: null,
      endsAt: null,
    });
    router.push('/(customer)/book/addons');
  };

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader title="Select service" subtitle={store.name} />
      <BookingProgress step={1} />

      <View style={styles.section}>
        <Text variant="label">Popular services</Text>
        {store.services.map((service) => (
          <Pressable
            key={service.id}
            onPress={() => setServiceId(service.id)}
            style={[styles.serviceCard, serviceId === service.id && styles.selectedCard]}
          >
            <View style={styles.serviceIcon}>
              <MaterialCommunityIcons name="content-cut" size={21} color={colors.razorGold} />
            </View>
            <View style={styles.grow}>
              <Text variant="label">{service.name}</Text>
              <Text variant="caption" color={colors.textSecondary} numberOfLines={2}>
                {service.durationMinutes} min · {service.description}
              </Text>
            </View>
            <Text variant="label" color={colors.razorGold}>
              ₹{service.price}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.section}>
        <Text variant="label">Choose professional</Text>
        {store.barbers.map((barber) => (
          <Pressable
            key={barber.id}
            onPress={() => setBarberId(barber.id)}
            style={[styles.barberCard, barberId === barber.id && styles.selectedCard]}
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
              <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
                {barber.specialties.join(' · ')}
              </Text>
            </View>
            {barberId === barber.id ? <Chip selected>Selected</Chip> : null}
          </Pressable>
        ))}
      </View>

      {selectedService ? (
        <Card style={styles.summaryCard}>
          <Text variant="caption" color={colors.textSecondary}>
            Selected
          </Text>
          <Text variant="label">{selectedService.name}</Text>
          <Text variant="caption" color={colors.textSecondary}>
            Time slots will be checked live in the next step.
          </Text>
        </Card>
      ) : null}

      <BookingBottomBar>
        <Button loading={continuing} disabled={!serviceId || !barberId} onPress={continueToAddOns}>
          Continue
        </Button>
      </BookingBottomBar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  section: { gap: spacing[3] },
  serviceCard: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  serviceIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.medium,
    backgroundColor: 'rgba(201,168,76,0.12)',
  },
  selectedCard: {
    borderColor: colors.razorGold,
    backgroundColor: 'rgba(201,168,76,0.10)',
  },
  grow: { flex: 1, minWidth: 0, gap: spacing[1] },
  barberCard: {
    minHeight: 84,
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
    width: 52,
    height: 52,
    borderRadius: radii.medium,
    backgroundColor: colors.obsidianMatte,
  },
  summaryCard: { padding: spacing[4] },
});
