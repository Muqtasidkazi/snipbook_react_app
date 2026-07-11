export type StoreLocation = {
  addressLine: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
};

export type StoreSummary = {
  id: string;
  slug: string;
  name: string;
  description: string;
  categories: string[];
  rating: number;
  reviewCount: number;
  startingPrice: number;
  currency: string;
  location: StoreLocation;
  distanceKm?: number;
  heroImageUrl?: string;
  isOpen: boolean;
};

export type StoreService = {
  id: string;
  name: string;
  description: string;
  category: string;
  durationMinutes: number;
  price: number;
  currency: string;
};

export type BarberProfile = {
  id: string;
  displayName: string;
  title: string;
  bio: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  avatarUrl?: string;
};

export type StoreDetail = StoreSummary & {
  amenities: string[];
  openingHours: string[];
  services: StoreService[];
  barbers: BarberProfile[];
};

export type StorePage = {
  items: StoreSummary[];
  page: number;
  limit: number;
  total: number;
  hasNextPage: boolean;
};

export type DiscoveryFilters = {
  search?: string;
  city?: string;
  area?: string;
  category?: string;
  minRating?: number;
  latitude?: number;
  longitude?: number;
  radiusKm?: number;
  sort?: 'recommended' | 'rating' | 'distance';
};
