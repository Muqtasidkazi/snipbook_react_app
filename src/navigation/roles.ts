import type { Href } from 'expo-router';

import type { UserRole } from '@/types/session';
import { isUserRole } from '@/types/session';

export function roleHomeHref(role: UserRole | unknown): Href {
  if (!isUserRole(role)) return '/(auth)';
  if (role === 'customer') return '/(customer)';
  if (role === 'barber' || role === 'salon_staff') return '/(professional)';
  if (role === 'salon_owner') return '/(owner)';
  return '/(auth)/unsupported-role';
}
