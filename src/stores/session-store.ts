import { create } from 'zustand';

import { authApi } from '@/api/auth';
import { tokenStore } from '@/auth/token-store';
import type {
  AuthSession,
  BranchSummary,
  SessionMetadata,
  SessionState,
  UserRole,
} from '@/types/session';
import { isMobileRole, isUserRole } from '@/types/session';

type SessionActions = {
  hydrate: () => Promise<void>;
  completeSession: (session: AuthSession) => Promise<void>;
  startDevelopmentSession: (role: UserRole) => void;
  switchRole: (role: UserRole) => void;
  setActiveBranch: (branch: BranchSummary | null) => void;
  signOut: (allSessions?: boolean) => Promise<void>;
};

const initialState: SessionState = {
  hydrationState: 'idle',
  user: null,
  availableRoles: [],
  roleAssignments: [],
  availableBranches: [],
  activeRole: null,
  activeBranch: null,
};

function chooseRole(metadata: SessionMetadata, current: UserRole | null): UserRole | null {
  if (current && metadata.availableRoles.includes(current)) return current;
  return metadata.availableRoles.find(isMobileRole) ?? metadata.availableRoles[0] ?? null;
}

function metadataState(metadata: SessionMetadata, current: SessionState): Partial<SessionState> {
  const activeRole = chooseRole(metadata, current.activeRole);
  const activeBranch =
    current.activeBranch &&
    metadata.availableBranches.some((branch) => branch.id === current.activeBranch?.id)
      ? current.activeBranch
      : (metadata.availableBranches[0] ?? null);
  return { ...metadata, activeRole, activeBranch };
}

export const useSessionStore = create<SessionState & SessionActions>((set, get) => ({
  ...initialState,
  hydrate: async () => {
    if (get().hydrationState !== 'idle') return;
    set({ hydrationState: 'hydrating' });
    if (!(await tokenStore.get())) {
      set({ ...initialState, hydrationState: 'hydrated' });
      return;
    }
    const result = await authApi.me();
    if (!result.success) {
      await tokenStore.clear();
      set({ ...initialState, hydrationState: 'hydrated' });
      return;
    }
    set({ ...metadataState(result.data, get()), hydrationState: 'hydrated' });
  },
  completeSession: async (session) => {
    await tokenStore.set(session.tokens);
    set({ ...metadataState(session, get()), hydrationState: 'hydrated' });
  },
  startDevelopmentSession: (role) =>
    set({
      hydrationState: 'hydrated',
      user: { id: 'development-user', displayName: 'Demo teammate', status: 'active' },
      availableRoles: ['customer', 'barber', 'salon_staff', 'salon_owner'],
      roleAssignments: [],
      availableBranches: [{ id: 'demo-branch', name: 'SnipBook Studio' }],
      activeRole: role,
      activeBranch: { id: 'demo-branch', name: 'SnipBook Studio' },
    }),
  switchRole: (role) => {
    const { availableRoles } = get();
    if (isUserRole(role) && availableRoles.includes(role)) set({ activeRole: role });
  },
  setActiveBranch: (activeBranch) => set({ activeBranch }),
  signOut: async (allSessions = false) => {
    const tokens = await tokenStore.get();
    if (tokens) await authApi.logout({ refreshToken: tokens.refreshToken, allSessions });
    await tokenStore.clear();
    set({ ...initialState, hydrationState: 'hydrated' });
  },
}));

export const selectIsAuthenticated = (state: SessionState) => state.user !== null;
