export const queryKeys = {
  session: ['session'] as const,
  branches: {
    all: ['branches'] as const,
    detail: (branchId: string) => ['branches', branchId] as const,
  },
  marketplace: {
    stores: (filters: Record<string, unknown> = {}) => ['marketplace', 'stores', filters] as const,
    store: (idOrSlug: string) => ['marketplace', 'stores', idOrSlug] as const,
    barber: (storeId: string, barberId: string) =>
      ['marketplace', 'stores', storeId, 'barbers', barberId] as const,
  },
  bookings: {
    all: ['bookings'] as const,
    mine: () => ['bookings', 'me'] as const,
    byRole: (role: string) => ['bookings', { role }] as const,
    detail: (bookingId: string) => ['bookings', bookingId] as const,
  },
  availability: {
    day: (storeId: string, serviceId: string, barberId: string, date: string) =>
      ['availability', storeId, serviceId, barberId, date] as const,
  },
} as const;
