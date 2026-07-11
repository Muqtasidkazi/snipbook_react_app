import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { approveBooking, cancelBooking, listMyBookings, rejectBooking } from '@/api/bookings';
import { queryKeys } from '@/api/query-keys';

export function useMyBookings() {
  return useQuery({
    queryKey: queryKeys.bookings.mine(),
    queryFn: listMyBookings,
  });
}

export function useBookingDetails(bookingId?: string) {
  return useQuery({
    queryKey: queryKeys.bookings.mine(),
    queryFn: listMyBookings,
    enabled: Boolean(bookingId),
    select: (bookings) => bookings.find((booking) => booking.id === bookingId) ?? null,
  });
}

export function useApproveBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: approveBooking,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useRejectBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ bookingId, reason }: { bookingId: string; reason?: string }) =>
      rejectBooking(bookingId, reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ bookingId, reason }: { bookingId: string; reason?: string }) =>
      cancelBooking(bookingId, reason),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}
