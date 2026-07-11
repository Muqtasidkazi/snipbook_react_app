import type { Identity } from '@/api/auth';

export function normalizePhone(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('+')) return `+${trimmed.slice(1).replace(/\D/g, '')}`;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return trimmed;
}

export function normalizeIdentity(value: string): Identity {
  const trimmed = value.trim();
  return trimmed.includes('@')
    ? { type: 'email', value: trimmed.toLowerCase() }
    : { type: 'phone', value: normalizePhone(trimmed) };
}
