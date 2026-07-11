export const userRoles = [
  'customer',
  'barber',
  'salon_staff',
  'salon_owner',
  'platform_admin',
  'support_agent',
] as const;

export type UserRole = (typeof userRoles)[number];
export type UserStatus = 'pending_verification' | 'active' | 'suspended' | 'deleted';
export type RoleScope = 'platform' | 'store';

export type UserSummary = {
  id: string;
  displayName: string;
  status: UserStatus;
  email?: string;
  phone?: string;
};

export type BranchSummary = {
  id: string;
  name: string;
};

export type RoleAssignment = {
  role: UserRole;
  scope: RoleScope;
  storeId?: string;
};

export type SessionMetadata = {
  user: UserSummary;
  availableRoles: UserRole[];
  roleAssignments: RoleAssignment[];
  availableBranches: BranchSummary[];
};

export type SessionTokens = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: string;
  refreshTokenExpiresAt: string;
};

export type AuthSession = SessionMetadata & { tokens: SessionTokens };

export type SessionState = {
  hydrationState: 'idle' | 'hydrating' | 'hydrated';
  user: UserSummary | null;
  availableRoles: UserRole[];
  roleAssignments: RoleAssignment[];
  availableBranches: BranchSummary[];
  activeRole: UserRole | null;
  activeBranch: BranchSummary | null;
};

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && userRoles.includes(value as UserRole);
}

export function isMobileRole(role: UserRole): boolean {
  return ['customer', 'barber', 'salon_staff', 'salon_owner'].includes(role);
}
