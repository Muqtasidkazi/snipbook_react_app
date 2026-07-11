import { apiRequest } from './client';

export type Booking = {
  id: string;
  customerId: string;
  storeId: string;
  storeName?: string;
  serviceId: string;
  serviceName?: string;
  barberId: string;
  barberName?: string;
  status: 'pending_salon_approval' | 'confirmed' | 'rejected' | 'cancelled';
  startsAt: string;
  endsAt: string;
  paymentPreference: 'pay_at_salon' | 'deposit' | 'full_payment';
  notes?: string;
  rejectedReason?: string;
  cancelledReason?: string;
  refundPolicy?: string;
  amount: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  cancelledAt?: string;
};
export type CreateBookingInput = {
  storeIdOrSlug: string;
  serviceId: string;
  barberId: string;
  startsAt: string;
  endsAt: string;
  notes?: string;
  paymentPreference: 'pay_at_salon' | 'deposit' | 'full_payment';
};

export async function createBooking(
  input: CreateBookingInput,
  idempotencyKey: string,
): Promise<Booking> {
  const result = await apiRequest<Booking>('/api/v1/bookings', {
    method: 'POST',
    authenticated: true,
    headers: { 'Idempotency-Key': idempotencyKey },
    body: input,
  });
  if (!result.success) throw result.error;
  return result.data;
}

export async function listMyBookings(): Promise<Booking[]> {
  const result = await apiRequest<Booking[]>('/api/v1/bookings/me', {
    authenticated: true,
  });
  if (!result.success) throw result.error;
  return result.data;
}

export async function approveBooking(bookingId: string): Promise<Booking> {
  const result = await apiRequest<Booking>(`/api/v1/bookings/${bookingId}/approve`, {
    method: 'POST',
    authenticated: true,
  });
  if (!result.success) throw result.error;
  return result.data;
}

export async function rejectBooking(bookingId: string, reason?: string): Promise<Booking> {
  const result = await apiRequest<Booking>(`/api/v1/bookings/${bookingId}/reject`, {
    method: 'POST',
    authenticated: true,
    body: reason ? { reason } : {},
  });
  if (!result.success) throw result.error;
  return result.data;
}

export async function cancelBooking(bookingId: string, reason?: string): Promise<Booking> {
  const result = await apiRequest<Booking>(`/api/v1/bookings/${bookingId}/cancel`, {
    method: 'POST',
    authenticated: true,
    body: reason ? { reason } : {},
  });
  if (!result.success) throw result.error;
  return result.data;
}
