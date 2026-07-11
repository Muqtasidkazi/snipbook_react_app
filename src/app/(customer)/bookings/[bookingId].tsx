import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import type { ComponentProps } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { BookingSummaryCard, BookingTimeline, SummaryRow } from '@/components/booking-summary';
import { BookingHeader, BookingInfoCard, BookingScreenLoader } from '@/components/booking-flow';
import { Button, Card, ErrorState, Screen, Text } from '@/components/ui';
import { useBookingDetails, useCancelBooking } from '@/hooks/use-bookings';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

export default function BookingDetailsScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useBookingDetails(bookingId);
  const cancelBooking = useCancelBooking();

  if (booking.isPending) {
    return (
      <Screen scroll={false}>
        <BookingScreenLoader
          title="Opening booking"
          body="Loading appointment status and salon details."
        />
      </Screen>
    );
  }

  if (booking.isError) {
    return (
      <Screen>
        <ErrorState title="Unable to load booking" onRetry={() => void booking.refetch()} />
      </Screen>
    );
  }

  if (!booking.data) {
    return (
      <Screen>
        <BookingHeader title="Booking details" />
        <BookingInfoCard>
          <Text variant="label">Booking not found</Text>
          <Text color={colors.textSecondary}>
            Pull refresh My Bookings or create a new appointment request.
          </Text>
        </BookingInfoCard>
        <Button onPress={() => router.replace('/(customer)/bookings')}>Back to My Bookings</Button>
      </Screen>
    );
  }

  const currentBooking = booking.data;
  const canCancel = ['pending_salon_approval', 'confirmed'].includes(currentBooking.status);

  const confirmCancel = () => {
    Alert.alert(
      'Cancel booking?',
      'Cancellation is allowed until 10 minutes before the appointment. Refund handling is marked as full refund until payments are configured.',
      [
        { text: 'Keep booking', style: 'cancel' },
        {
          text: 'Cancel booking',
          style: 'destructive',
          onPress: () =>
            cancelBooking.mutate({
              bookingId: currentBooking.id,
              reason: 'Cancelled by customer',
            }),
        },
      ],
    );
  };

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader title="Booking details" subtitle={currentBooking.storeName ?? 'Appointment'} />
      <BookingSummaryCard booking={currentBooking} />
      <BookingTimeline booking={currentBooking} />

      {currentBooking.notes ? (
        <BookingInfoCard>
          <Text variant="label">Your notes</Text>
          <Text color={colors.textSecondary}>{currentBooking.notes}</Text>
        </BookingInfoCard>
      ) : null}

      <Card style={styles.supportCard}>
        <Text variant="label">Salon support</Text>
        <SummaryRow label="Contact" value="Coming soon" />
        <SummaryRow label="Directions" value="Map provider pending" />
      </Card>

      <View style={styles.actions}>
        <ActionButton icon="calendar-plus" label="Add to calendar" />
        <ActionButton icon="calendar-sync" label="Reschedule" />
        <ActionButton
          icon="calendar-remove"
          label={cancelBooking.isPending ? 'Cancelling...' : 'Cancel booking'}
          helper={
            canCancel
              ? 'Backend enforces the 10-minute cutoff'
              : 'Cancellation is only for pending or confirmed bookings'
          }
          destructive
          disabled={!canCancel || cancelBooking.isPending}
          onPress={confirmCancel}
        />
        {cancelBooking.error ? (
          <Text variant="caption" color={colors.error}>
            {(cancelBooking.error as { message?: string }).message ?? 'Unable to cancel booking.'}
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

function ActionButton({
  icon,
  label,
  helper = 'Not configured yet',
  destructive = false,
  disabled = false,
  onPress,
}: {
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  helper?: string;
  destructive?: boolean;
  disabled?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      disabled={disabled || !onPress}
      onPress={onPress}
      style={[styles.actionButton, disabled && styles.disabledAction]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={20}
        color={destructive ? colors.error : colors.razorGold}
      />
      <Text color={destructive ? colors.error : colors.offWhite}>{label}</Text>
      <Text variant="caption" color={colors.textSecondary}>
        {helper}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  card: { padding: spacing[4], gap: spacing[3] },
  supportCard: {
    padding: spacing[4],
    gap: spacing[3],
    backgroundColor: colors.deepSlate,
  },
  actions: { gap: spacing[2] },
  actionButton: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.obsidianMatte,
  },
  disabledAction: { opacity: 0.55 },
});
