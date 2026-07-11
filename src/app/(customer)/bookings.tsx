import { router } from 'expo-router';
import { Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import type { Booking } from '@/api/bookings';
import { BookingCompactCard } from '@/components/booking-summary';
import { Card, EmptyState, ErrorState, LoadingSkeleton, Screen, Text } from '@/components/ui';
import { useMyBookings } from '@/hooks/use-bookings';
import { colors, radii, spacing } from '@/theme/tokens';

export default function BookingsScreen() {
  const bookings = useMyBookings();

  if (bookings.isLoading) {
    return (
      <Screen>
        <Text variant="title">My bookings</Text>
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} style={styles.card}>
            <LoadingSkeleton width="50%" height={18} />
            <LoadingSkeleton height={14} />
            <LoadingSkeleton width="70%" height={14} />
          </Card>
        ))}
      </Screen>
    );
  }

  if (bookings.isError) {
    return (
      <Screen>
        <ErrorState title="Unable to load bookings" onRetry={() => void bookings.refetch()} />
      </Screen>
    );
  }

  const items = bookings.data ?? [];

  return (
    <Screen
      contentStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={bookings.isFetching}
          tintColor={colors.razorGold}
          onRefresh={() => void bookings.refetch()}
        />
      }
    >
      <View style={styles.header}>
        <View>
          <Text variant="title">My bookings</Text>
          <Text variant="caption" color={colors.textSecondary}>
            Upcoming · Past · Cancelled
          </Text>
        </View>
        <Pressable style={styles.headerAction} onPress={() => router.push('/(customer)/explore')}>
          <Text variant="label" color={colors.razorGold}>
            + Book appointment
          </Text>
        </Pressable>
      </View>

      {items.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          body="Choose a salon, service, barber and time to request your first appointment."
        />
      ) : (
        <>
          <View style={styles.segment}>
            <Text variant="caption" color={colors.razorGold}>
              Upcoming
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              Past
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              Cancelled
            </Text>
          </View>
          {items.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </>
      )}
    </Screen>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        router.push({
          pathname: '/(customer)/bookings/[bookingId]',
          params: { bookingId: booking.id },
        })
      }
    >
      <BookingCompactCard booking={booking} />
      {booking.rejectedReason || booking.cancelledReason ? (
        <Text
          variant="caption"
          color={booking.rejectedReason ? colors.error : colors.textSecondary}
        >
          {booking.rejectedReason ?? booking.cancelledReason}
        </Text>
      ) : null}
      <Text variant="caption" color={colors.razorGold} style={styles.viewDetails}>
        View details →
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[10],
  },
  header: {
    gap: spacing[3],
  },
  headerAction: {
    minHeight: 36,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.deepSlate,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: spacing[2],
    padding: spacing[2],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  card: {
    padding: spacing[4],
    gap: spacing[3],
  },
  viewDetails: { alignSelf: 'flex-end', marginTop: spacing[1], marginRight: spacing[2] },
});
