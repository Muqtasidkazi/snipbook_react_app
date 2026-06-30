import { create } from 'zustand';

import type { BranchSummary, SessionState, UserRole } from '@/types/session';
import { isUserRole } from '@/types/session';

type SessionActions = {
  hydrate: () => Promise<void>;
  startDevelopmentSession: (role: UserRole) => void;
  switchRole: (role: UserRole) => void;
  setActiveBranch: (branch: BranchSummary | null) => void;
  signOut: () => void;
};

const initialState: SessionState = {
  hydrationState: 'idle',
  user: null,
  availableRoles: [],
  activeRole: null,
  activeBranch: null,
};

export const useSessionStore = create<SessionState & SessionActions>((set, get) => ({
  ...initialState,
  hydrate: async () => {
    if (get().hydrationState !== 'idle') return;
    set({ hydrationState: 'hydrating' });
    await Promise.resolve();
    set({ hydrationState: 'hydrated' });
  },
  startDevelopmentSession: (role) =>
    set({
      hydrationState: 'hydrated',
      user: { id: 'development-user', displayName: 'Demo teammate' },
      availableRoles: ['customer', 'barber', 'owner', 'admin'],
      activeRole: role,
      activeBranch: { id: 'demo-branch', name: 'SnipBook Studio' },
    }),
  switchRole: (role) => {
    const { availableRoles } = get();
    if (isUserRole(role) && availableRoles.includes(role)) set({ activeRole: role });
  },
  setActiveBranch: (activeBranch) => set({ activeBranch }),
  signOut: () => set({ ...initialState, hydrationState: 'hydrated' }),
}));

export const selectIsAuthenticated = (state: SessionState) => state.user !== null;
