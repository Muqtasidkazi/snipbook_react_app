import { create } from 'zustand';

import type { Identity, OtpPurpose } from '@/api/auth';

type AuthFlowState = {
  challengeId: string | null;
  purpose: OtpPurpose | null;
  verificationToken: string | null;
  resendIdentity: Identity | null;
  setChallenge: (challengeId: string, purpose: OtpPurpose, resendIdentity?: Identity) => void;
  setVerificationToken: (token: string) => void;
  clear: () => void;
};

export const useAuthFlowStore = create<AuthFlowState>((set) => ({
  challengeId: null,
  purpose: null,
  verificationToken: null,
  resendIdentity: null,
  setChallenge: (challengeId, purpose, resendIdentity) =>
    set({ challengeId, purpose, verificationToken: null, resendIdentity: resendIdentity ?? null }),
  setVerificationToken: (verificationToken) => set({ verificationToken }),
  clear: () =>
    set({ challengeId: null, purpose: null, verificationToken: null, resendIdentity: null }),
}));
