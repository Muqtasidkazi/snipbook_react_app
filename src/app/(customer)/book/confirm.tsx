import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { BookingSummaryCard } from '@/components/booking-summary';
import { BookingHeader, BookingInfoCard, BookingScreenLoader } from '@/components/booking-flow';
import { Button, ErrorState, Screen, Text } from '@/components/ui';
import { useBookingDetails } from '@/hooks/use-bookings';
import { colors, spacing } from '@/theme/tokens';

export default function BookingConfirmationScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useBookingDetails(bookingId);

  if (booking.isPending) {
    return (
      <Screen scroll={false}>
        <BookingScreenLoader
          title="Sending booking request"
          body="Saving your appointment request and preparing confirmation."
        />
      </Screen>
    );
  }

  if (booking.isError) {
    return (
      <Screen>
        <ErrorState title="Unable to load confirmation" onRetry={() => void booking.refetch()} />
      </Screen>
    );
  }

  if (!booking.data) {
    return (
      <Screen>
        <BookingHeader title="Booking request sent" />
        <BookingInfoCard>
          <Text variant="label">Request created</Text>
          <Text color={colors.textSecondary}>
            We could not load the full summary yet. Check My Bookings for the latest status.
          </Text>
        </BookingInfoCard>
        <Button onPress={() => router.replace('/(customer)/bookings')}>View My Bookings</Button>
      </Screen>
    );
  }

  const confirmedBooking = booking.data;

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.successPanel}>
        <View style={styles.iconRing}>
          <View style={styles.iconOrb}>
            <MaterialCommunityIcons name="check" size={38} color={colors.razorGold} />
          </View>
        </View>
        <Text variant="title" style={styles.centerText}>
          Booking Confirmed!
        </Text>
        <Text color={colors.textSecondary} style={styles.centerText}>
          Your request has been sent to the salon. Approval status will update in My Bookings.
        </Text>
      </View>

      <BookingSummaryCard booking={confirmedBooking} title="Booking Details" />

      <BookingInfoCard>
        <Text variant="label">What happens next?</Text>
        <Text color={colors.textSecondary}>
          The salon can approve or reject this request. Payment collection will be configured in the
          payments slice.
        </Text>
      </BookingInfoCard>

      <View style={styles.actions}>
        <Button
          onPress={() =>
            router.replace({
              pathname: '/(customer)/bookings/[bookingId]',
              params: { bookingId: confirmedBooking.id },
            })
          }
        >
          View booking details
        </Button>
        <Button variant="secondary" onPress={() => router.replace('/(customer)/bookings')}>
          View My Bookings
        </Button>
        <Button variant="ghost" onPress={() => router.replace('/(customer)')}>
          Back to Home
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  successPanel: {
    alignItems: 'center',
    gap: spacing[3],
    padding: spacing[5],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    backgroundColor: colors.deepSlate,
  },
  iconRing: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.razorGold,
    borderRadius: 48,
    backgroundColor: 'rgba(201,168,76,0.08)',
  },
  iconOrb: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 36,
    borderWidth: 2,
    borderColor: colors.razorGold,
    backgroundColor: colors.obsidianMatte,
    shadowColor: colors.razorGold,
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },
  centerText: { textAlign: 'center' },
  actions: { gap: spacing[2] },
});
