import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { createBooking, type Booking } from '@/api/bookings';
import { queryKeys } from '@/api/query-keys';
import { SummaryLine, formatDate, formatMoney, formatTime } from '@/components/booking-summary';
import {
  BookingBottomBar,
  BookingHeader,
  BookingInfoCard,
  BookingProgress,
  BookingScreenLoader,
} from '@/components/booking-flow';
import { Button, Chip, ErrorState, Screen, Text } from '@/components/ui';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { useBookingDraftStore } from '@/stores/booking-draft-store';
import { colors, spacing } from '@/theme/tokens';

export default function BookingReviewScreen() {
  const draft = useBookingDraftStore();
  const store = useStoreDetails(draft.storeSlug ?? '');
  const queryClient = useQueryClient();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (
    !draft.storeSlug ||
    !draft.serviceIds[0] ||
    !draft.professionalId ||
    !draft.startsAt ||
    !draft.endsAt
  ) {
    return (
      <Screen>
        <BookingHeader title="Review booking" />
        <BookingInfoCard>
          <Text variant="label">Booking draft expired</Text>
          <Text color={colors.textSecondary}>Please choose your service and time again.</Text>
        </BookingInfoCard>
        <Button onPress={() => router.back()}>Choose again</Button>
      </Screen>
    );
  }

  if (store.isPending) {
    return (
      <Screen scroll={false}>
        <BookingScreenLoader
          title="Building your summary"
          body="Checking salon, service and barber details before confirmation."
        />
      </Screen>
    );
  }

  if (store.isError) {
    return (
      <Screen>
        <ErrorState title="Unable to load booking summary" onRetry={() => void store.refetch()} />
      </Screen>
    );
  }

  const service = store.data.services.find((item) => item.id === draft.serviceIds[0]);
  const barber = store.data.barbers.find((item) => item.id === draft.professionalId);
  const start = new Date(draft.startsAt);

  const submit = async () => {
    setLoading(true);
    setError('');
    try {
      const booking = await createBooking(
        {
          storeIdOrSlug: draft.storeSlug!,
          serviceId: draft.serviceIds[0]!,
          barberId: draft.professionalId!,
          startsAt: draft.startsAt!,
          endsAt: draft.endsAt!,
          ...(draft.notes ? { notes: draft.notes } : {}),
          paymentPreference: draft.paymentPreference,
        },
        draft.idempotencyKey,
      );
      queryClient.setQueryData<Booking[]>(queryKeys.bookings.mine(), (current) => {
        const existing = current ?? [];
        return [booking, ...existing.filter((item) => item.id !== booking.id)];
      });
      draft.clearDraft();
      router.replace({
        pathname: '/(customer)/book/confirm',
        params: { bookingId: booking.id },
      });
    } catch (cause) {
      setError((cause as { message?: string }).message ?? 'Unable to create booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader title="Booking summary" subtitle={store.data.name} />
      <BookingProgress step={5} />

      <View style={styles.summaryPanel}>
        <Text variant="caption" color={colors.razorGold}>
          Booking Summary
        </Text>
        <Text variant="title">{service?.name ?? 'Selected service'}</Text>
        <View style={styles.divider} />
        <SummaryLine label="Salon" value={store.data.name} />
        <SummaryLine label="Barber" value={barber?.displayName ?? 'Selected professional'} />
        <SummaryLine label="Date & Time" value={`${formatDate(start)}, ${formatTime(start)}`} />
        <SummaryLine label="Duration" value={`${service?.durationMinutes ?? 0} min`} />
        <View style={styles.amountBox}>
          <View>
            <Text variant="caption" color={colors.textSecondary}>
              Total Amount
            </Text>
            <Text variant="title" color={colors.razorGold}>
              {formatMoney(service?.price ?? 0)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="label">Payment preference</Text>
        <View style={styles.row}>
          {(['pay_at_salon', 'deposit', 'full_payment'] as const).map((value) => (
            <Chip
              key={value}
              selected={draft.paymentPreference === value}
              onPress={() => draft.updateDraft({ paymentPreference: value })}
            >
              {value === 'pay_at_salon'
                ? 'Pay at salon'
                : value === 'deposit'
                  ? 'Deposit'
                  : 'Full payment'}
            </Chip>
          ))}
        </View>
        <Text variant="caption" color={colors.textSecondary}>
          Payment collection will be configured in Slice 4.
        </Text>
      </View>

      {draft.notes ? (
        <BookingInfoCard>
          <Text variant="label">Notes</Text>
          <Text color={colors.textSecondary}>{draft.notes}</Text>
        </BookingInfoCard>
      ) : null}

      <BookingInfoCard>
        <Text variant="label">Salon approval required</Text>
        <Text color={colors.textSecondary}>
          Your request will stay pending until the salon approves it.
        </Text>
      </BookingInfoCard>

      {error ? <Text color={colors.error}>{error}</Text> : null}

      <BookingBottomBar>
        <Button loading={loading} onPress={() => void submit()}>
          Confirm booking request
        </Button>
      </BookingBottomBar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  summaryPanel: {
    gap: spacing[3],
    padding: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.deepSlate,
  },
  divider: { height: 1, backgroundColor: colors.border },
  amountBox: {
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: 'rgba(201,168,76,0.08)',
  },
  section: { gap: spacing[2] },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
});
