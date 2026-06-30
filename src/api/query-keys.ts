export const queryKeys = {
  session: ['session'] as const,
  branches: {
    all: ['branches'] as const,
    detail: (branchId: string) => ['branches', branchId] as const,
  },
  bookings: {
    all: ['bookings'] as const,
    byRole: (role: string) => ['bookings', { role }] as const,
    detail: (bookingId: string) => ['bookings', bookingId] as const,
  },
} as const;
