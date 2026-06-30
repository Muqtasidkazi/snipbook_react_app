export const userRoles = ['customer', 'barber', 'owner', 'admin'] as const;

export type UserRole = (typeof userRoles)[number];

export type UserSummary = {
  id: string;
  displayName: string;
};

export type BranchSummary = {
  id: string;
  name: string;
};

export type SessionState = {
  hydrationState: 'idle' | 'hydrating' | 'hydrated';
  user: UserSummary | null;
  availableRoles: UserRole[];
  activeRole: UserRole | null;
  activeBranch: BranchSummary | null;
};

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && userRoles.includes(value as UserRole);
}
