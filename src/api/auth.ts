import { apiRequest } from './client';
import type { AuthSession, SessionMetadata } from '@/types/session';

export type Identity = { type: 'email' | 'phone'; value: string };
export type OtpPurpose = 'registration' | 'login' | 'password_reset' | 'change_identity';
export type OtpChallenge = {
  challengeId: string;
  expiresAt: string;
  resendAvailableAt: string;
};
export type OtpVerification = {
  verified: true;
  purpose: OtpPurpose;
  verificationToken: string;
  expiresAt: string;
};
export type OwnerOnboardingReceipt = {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
};

export const authApi = {
  registerCustomer: (body: {
    displayName: string;
    phone: string;
    email?: string;
    password: string;
    acceptedTermsVersion: string;
  }) => apiRequest<OtpChallenge>('/api/v1/auth/customers/register', { method: 'POST', body }),

  requestOtp: (body: { identity: Identity; channel: 'email' | 'sms'; purpose: OtpPurpose }) =>
    apiRequest<OtpChallenge>('/api/v1/auth/otp/request', { method: 'POST', body }),

  verifyOtp: (body: { challengeId: string; code: string }) =>
    apiRequest<OtpVerification>('/api/v1/auth/otp/verify', { method: 'POST', body }),

  passwordSession: (body: { identity: Identity; password: string; deviceId: string }) =>
    apiRequest<AuthSession>('/api/v1/auth/sessions/password', { method: 'POST', body }),

  otpSession: (body: { verificationToken: string; deviceId: string }) =>
    apiRequest<AuthSession>('/api/v1/auth/sessions/otp', { method: 'POST', body }),

  me: () => apiRequest<SessionMetadata>('/api/v1/auth/me', { authenticated: true }),

  logout: (body: { refreshToken: string; allSessions: boolean }) =>
    apiRequest<null>('/api/v1/auth/sessions/current', {
      method: 'DELETE',
      authenticated: true,
      body,
    }),

  forgotPassword: (identity: Identity) =>
    apiRequest<OtpChallenge>('/api/v1/auth/password/forgot', {
      method: 'POST',
      body: { identity },
    }),

  resetPassword: (body: { resetToken: string; newPassword: string }) =>
    apiRequest<null>('/api/v1/auth/password/reset', { method: 'POST', body }),

  ownerOnboarding: (body: {
    legalName: string;
    contactName: string;
    email: string;
    phone: string;
    proposedStoreName: string;
    city: string;
  }) =>
    apiRequest<OwnerOnboardingReceipt>('/api/v1/owner-onboarding', {
      method: 'POST',
      authenticated: true,
      body,
    }),
};
