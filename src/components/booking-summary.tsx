import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Booking } from '@/api/bookings';
import { Text } from '@/components/ui';
import { colors, radii, spacing } from '@/theme/tokens';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export function BookingStatusBadge({ status }: { status: Booking['status'] }) {
  const meta = statusMeta(status);
  return (
    <View style={[styles.statusPill, { borderColor: meta.color }]}>
      <View style={[styles.statusDot, { backgroundColor: meta.color }]} />
      <Text variant="caption" color={meta.color}>
        {meta.label}
      </Text>
    </View>
  );
}

export function BookingSummaryCard({
  booking,
  title = 'Booking Summary',
}: {
  booking: Booking;
  title?: string;
}) {
  const start = new Date(booking.startsAt);
  const end = new Date(booking.endsAt);
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <View>
          <Text variant="caption" color={colors.razorGold}>
            {title}
          </Text>
          <Text variant="label">{booking.storeName ?? 'Salon appointment'}</Text>
        </View>
        <BookingStatusBadge status={booking.status} />
      </View>

      <View style={styles.divider} />

      <SummaryLine label="Service" value={booking.serviceName ?? 'Selected service'} />
      <SummaryLine label="Barber" value={booking.barberName ?? 'Assigned barber'} />
      <SummaryLine label="Date & Time" value={`${formatDate(start)}, ${formatTime(start)}`} />
      <SummaryLine label="Duration" value={`${durationMinutes(start, end)} min`} />
      <SummaryLine
        label="Payment"
        value={paymentLabel(booking.paymentPreference)}
        accent={colors.razorGold}
      />

      <View style={styles.amountBox}>
        <View>
          <Text variant="caption" color={colors.textSecondary}>
            Total Amount
          </Text>
          <Text variant="title" color={colors.razorGold}>
            {formatMoney(booking.amount, booking.currency)}
          </Text>
        </View>
        <MaterialCommunityIcons name="receipt-text-outline" size={24} color={colors.razorGold} />
      </View>
    </View>
  );
}

export function BookingCompactCard({ booking }: { booking: Booking }) {
  const start = new Date(booking.startsAt);
  return (
    <View style={styles.compactPanel}>
      <View style={styles.compactTop}>
        <View style={styles.dateTile}>
          <Text variant="caption" color={colors.textSecondary}>
            {start.toLocaleDateString('en-IN', { month: 'short' })}
          </Text>
          <Text variant="title" color={colors.razorGold}>
            {start.getDate()}
          </Text>
        </View>
        <View style={styles.flex}>
          <Text variant="label">{booking.storeName ?? 'Salon appointment'}</Text>
          <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
            {booking.serviceName ?? 'Selected service'}
          </Text>
          <Text variant="caption" color={colors.razorGold}>
            {formatTime(start)} · {booking.barberName ?? 'Assigned barber'}
          </Text>
        </View>
      </View>
      <View style={styles.compactBottom}>
        <BookingStatusBadge status={booking.status} />
        <Text variant="caption" color={colors.textSecondary}>
          {formatMoney(booking.amount, booking.currency)}
        </Text>
      </View>
    </View>
  );
}

export function BookingTimeline({ booking }: { booking: Booking }) {
  const confirmed = booking.status === 'confirmed';
  const rejected = booking.status === 'rejected';
  const cancelled = booking.status === 'cancelled';
  return (
    <View style={styles.panel}>
      <Text variant="label">Booking Status</Text>
      <TimelineItem
        active
        icon="calendar-plus"
        title="Request submitted"
        body={formatDateTime(new Date(booking.createdAt))}
      />
      <TimelineItem
        active={booking.status === 'pending_salon_approval'}
        icon="clock-outline"
        title="Salon approval"
        body={
          booking.status === 'pending_salon_approval'
            ? 'Waiting for salon confirmation'
            : 'Salon has reviewed your request'
        }
      />
      <TimelineItem
        active={confirmed || rejected || cancelled}
        icon={
          confirmed
            ? 'check-circle-outline'
            : rejected
              ? 'close-circle-outline'
              : cancelled
                ? 'calendar-remove-outline'
                : 'circle-outline'
        }
        title={
          confirmed ? 'Confirmed' : rejected ? 'Rejected' : cancelled ? 'Cancelled' : 'Final status'
        }
        body={
          confirmed
            ? booking.approvedAt
              ? formatDateTime(new Date(booking.approvedAt))
              : 'Your appointment is confirmed'
            : rejected
              ? (booking.rejectedReason ?? 'The salon rejected this request')
              : cancelled
                ? (booking.cancelledReason ?? 'Cancelled by customer')
                : 'This will update after salon action'
        }
      />
    </View>
  );
}

export function SummaryLine({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <View style={styles.summaryLine}>
      <Text variant="caption" color={colors.textSecondary}>
        {label}
      </Text>
      <Text variant="label" style={styles.summaryValue} color={accent ?? colors.offWhite}>
        {value}
      </Text>
    </View>
  );
}

export const SummaryRow = SummaryLine;

function TimelineItem({
  active,
  icon,
  title,
  body,
}: {
  active: boolean;
  icon: IconName;
  title: string;
  body: string;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={[styles.timelineIcon, active && styles.timelineIconActive]}>
        <MaterialCommunityIcons
          name={icon}
          size={17}
          color={active ? colors.obsidianMatte : colors.textSecondary}
        />
      </View>
      <View style={styles.flex}>
        <Text variant="label">{title}</Text>
        <Text variant="caption" color={colors.textSecondary}>
          {body}
        </Text>
      </View>
    </View>
  );
}

function statusMeta(status: Booking['status']) {
  if (status === 'confirmed') return { label: 'Confirmed', color: colors.success };
  if (status === 'rejected') return { label: 'Rejected', color: colors.error };
  if (status === 'cancelled') return { label: 'Cancelled', color: colors.textSecondary };
  return { label: 'Pending', color: colors.warning };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    weekday: 'short',
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateTime(date: Date): string {
  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function formatMoney(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function paymentLabel(value: Booking['paymentPreference']): string {
  if (value === 'deposit') return 'Deposit preferred';
  if (value === 'full_payment') return 'Full payment preferred';
  return 'Pay at salon';
}

function durationMinutes(start: Date, end: Date): number {
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 60_000));
}

const panelBase = {
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radii.large,
  backgroundColor: colors.deepSlate,
} as const;

const styles = StyleSheet.create({
  panel: {
    ...panelBase,
    gap: spacing[3],
    padding: spacing[4],
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  statusPill: {
    minHeight: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    paddingHorizontal: spacing[2],
    borderWidth: 1,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(18,20,20,0.78)',
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  divider: { height: 1, backgroundColor: colors.border },
  summaryLine: {
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  summaryValue: { flex: 1, minWidth: 0, textAlign: 'right' },
  amountBox: {
    marginTop: spacing[1],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: 'rgba(201,168,76,0.08)',
  },
  compactPanel: {
    ...panelBase,
    gap: spacing[3],
    padding: spacing[3],
  },
  compactTop: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  compactBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[2],
  },
  dateTile: {
    width: 56,
    minHeight: 62,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.obsidianMatte,
  },
  flex: { flex: 1, minWidth: 0, gap: spacing[1] },
  timelineItem: { flexDirection: 'row', gap: spacing[3] },
  timelineIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.obsidianMatte,
  },
  timelineIconActive: {
    borderColor: colors.razorGold,
    backgroundColor: colors.razorGold,
  },
});
