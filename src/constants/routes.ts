export const routes = {
  auth: { root: '/(auth)', login: '/(auth)/login', register: '/(auth)/register' },
  customer: {
    home: '/(customer)',
    explore: '/(customer)/explore',
    map: '/(customer)/map',
    store: (salonId: string) => `/(customer)/stores/${salonId}` as const,
    barber: (salonId: string, barberId: string) =>
      `/(customer)/barbers/${barberId}?salonId=${salonId}` as const,
  },
} as const;
