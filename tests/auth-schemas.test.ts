import {
  forgotPasswordSchema,
  loginSchema,
  otpSchema,
  registerSchema,
  resetPasswordSchema,
} from '@/schemas/auth';

describe('authentication validation', () => {
  it('accepts a valid customer registration', () => {
    expect(
      registerSchema.safeParse({
        displayName: 'Aarav Shah',
        phone: '9876543210',
        email: 'aarav@example.com',
        password: 'strongpass1',
      }).success,
    ).toBe(true);
  });
  it('rejects invalid registration and login input', () => {
    expect(
      registerSchema.safeParse({
        displayName: 'A',
        phone: '123',
        email: 'wrong',
        password: 'short',
      }).success,
    ).toBe(false);
    expect(loginSchema.safeParse({ identity: '', password: '' }).success).toBe(false);
  });
  it('requires a six-digit OTP', () => {
    expect(otpSchema.safeParse({ code: '123456' }).success).toBe(true);
    expect(otpSchema.safeParse({ code: '12345a' }).success).toBe(false);
  });
  it('validates recovery identity and matching reset passwords', () => {
    expect(forgotPasswordSchema.safeParse({ identity: 'user@example.com' }).success).toBe(true);
    expect(
      resetPasswordSchema.safeParse({ password: 'strongpass1', confirmPassword: 'different1' })
        .success,
    ).toBe(false);
  });
});
