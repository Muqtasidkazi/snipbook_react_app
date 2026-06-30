import { Redirect } from 'expo-router';
import type { PropsWithChildren } from 'react';

import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';
import type { UserRole } from '@/types/session';

export function RoleGuard({
  allowedRoles,
  children,
}: PropsWithChildren<{ allowedRoles: UserRole[] }>) {
  const hydrated = useSessionStore((state) => state.hydrationState === 'hydrated');
  const user = useSessionStore((state) => state.user);
  const activeRole = useSessionStore((state) => state.activeRole);

  if (!hydrated) return null;
  if (!user) return <Redirect href="/(auth)" />;
  if (!activeRole || !allowedRoles.includes(activeRole))
    return <Redirect href={roleHomeHref(activeRole)} />;
  return children;
}
