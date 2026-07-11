import { z } from 'zod';

const identity = z.string().trim().min(1, 'Enter your email address or phone number.');
const password = z.string().min(10, 'Use at least 10 characters.');

export const loginSchema = z.object({ identity, password });
export const registerSchema = z.object({
  displayName: z.string().trim().min(2, 'Enter your full name.'),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+91)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number.'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email address.')]),
  password,
});
export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Enter the six-digit code.'),
});
export const forgotPasswordSchema = z.object({ identity });
export const resetPasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });
