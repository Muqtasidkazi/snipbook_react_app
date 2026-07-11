import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  BookingBottomBar,
  BookingHeader,
  BookingInfoCard,
  BookingProgress,
  BookingScreenLoader,
} from '@/components/booking-flow';
import { Button, Card, Chip, ErrorState, Screen, Text } from '@/components/ui';
import { useAvailability } from '@/hooks/use-availability';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { useBookingDraftStore } from '@/stores/booking-draft-store';
import { colors, radii, spacing } from '@/theme/tokens';

export default function BookingDateTimeScreen() {
  const draft = useBookingDraftStore();
  const store = useStoreDetails(draft.storeSlug ?? '');
  const dates = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const value = new Date();
        value.setDate(value.getDate() + index);
        return value.toISOString().slice(0, 10);
      }),
    [],
  );
  const [date, setDate] = useState(dates[0] ?? '');
  const availability = useAvailability(
    draft.storeSlug ?? '',
    draft.serviceIds[0] ?? '',
    draft.professionalId ?? '',
    date,
  );
  const selectedSlot =
    draft.startsAt && draft.endsAt ? { startAt: draft.startsAt, endAt: draft.endsAt } : undefined;

  if (!draft.storeSlug || !draft.serviceIds[0] || !draft.professionalId) {
    return (
      <Screen>
        <BookingHeader title="Date & time" />
        <BookingInfoCard>
          <Text variant="label">Booking selection missing</Text>
          <Text color={colors.textSecondary}>Please choose a service and professional again.</Text>
        </BookingInfoCard>
        <Button onPress={() => router.back()}>Choose again</Button>
      </Screen>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader
        title="Select date & time"
        subtitle={store.data?.name ?? 'Live availability'}
      />
      <BookingProgress step={3} />

      <View style={styles.section}>
        <Text variant="label">Choose date</Text>
        <View style={styles.dateRow}>
          {dates.map((value) => {
            const selected = date === value;
            const displayDate = new Date(`${value}T12:00:00`);
            return (
              <Pressable
                key={value}
                onPress={() => {
                  setDate(value);
                  draft.updateDraft({ startsAt: null, endsAt: null });
                }}
                style={[styles.dateCard, selected && styles.dateCardSelected]}
              >
                <Text variant="caption" color={selected ? colors.razorGold : colors.textSecondary}>
                  {displayDate.toLocaleDateString('en-IN', { weekday: 'short' })}
                </Text>
                <Text variant="title" color={selected ? colors.razorGold : colors.offWhite}>
                  {displayDate.getDate()}
                </Text>
                <Text variant="caption" color={colors.textSecondary}>
                  {displayDate.toLocaleDateString('en-IN', { month: 'short' })}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <View>
          <Text variant="label">Available time</Text>
          <Text variant="caption" color={colors.textSecondary}>
            {new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>
        </View>

        {availability.isPending ? (
          <Card style={styles.slotLoader}>
            <BookingScreenLoader
              title="Finding open chairs"
              body="Checking live barber availability for your selected service."
            />
          </Card>
        ) : null}

        {availability.isError ? (
          <ErrorState title="Unable to load times" onRetry={() => void availability.refetch()} />
        ) : null}

        {availability.data ? (
          <View style={styles.slots}>
            {availability.data.slots.map((item) => (
              <Chip
                key={item.startAt}
                selected={selectedSlot?.startAt === item.startAt}
                onPress={() => draft.updateDraft({ startsAt: item.startAt, endsAt: item.endAt })}
              >
                {item.localStartTime}
              </Chip>
            ))}
          </View>
        ) : null}

        {availability.data && !availability.data.slots.length ? (
          <BookingInfoCard>
            <Text variant="label">No available slots</Text>
            <Text color={colors.textSecondary}>
              Try another date or choose a different professional.
            </Text>
          </BookingInfoCard>
        ) : null}
      </View>

      <BookingBottomBar>
        <Button
          disabled={!draft.startsAt || !draft.endsAt}
          onPress={() => router.push('/(customer)/book/notes')}
        >
          Continue to notes
        </Button>
      </BookingBottomBar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  section: { gap: spacing[3] },
  dateRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
  dateCard: {
    width: 62,
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[2],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  dateCardSelected: {
    borderColor: colors.razorGold,
    backgroundColor: 'rgba(201,168,76,0.12)',
  },
  slotLoader: { minHeight: 230, padding: 0, overflow: 'hidden' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
});
