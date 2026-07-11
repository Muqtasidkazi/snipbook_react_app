import { useQueryClient } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';

import { Text } from '@/components/ui';
import { i18n } from '@/localization/i18n';
import { roleHomeHref } from '@/navigation/roles';
import { AppProviders } from '@/providers/app-providers';
import { normalizeIdentity, normalizePhone } from '@/auth/identity';

function QueryConsumer() {
  const client = useQueryClient();
  return <Text>{client ? 'query-ready' : 'query-missing'}</Text>;
}

describe('application foundation', () => {
  it('makes the query client available through root providers', () => {
    render(
      <AppProviders>
        <QueryConsumer />
      </AppProviders>,
    );
    expect(screen.getByText('query-ready')).toBeOnTheScreen();
  });

  it('falls back to English for missing Marathi translations', async () => {
    await i18n.changeLanguage('mr');
    expect(i18n.t('dashboard:customerBody')).toBe(
      'Discover services and manage upcoming bookings here.',
    );
  });

  it('maps roles and rejects an invalid role safely', () => {
    expect(roleHomeHref('customer')).toBe('/(customer)');
    expect(roleHomeHref('barber')).toBe('/(professional)');
    expect(roleHomeHref('salon_staff')).toBe('/(professional)');
    expect(roleHomeHref('salon_owner')).toBe('/(owner)');
    expect(roleHomeHref('platform_admin')).toBe('/(auth)/unsupported-role');
    expect(roleHomeHref('not-a-role')).toBe('/(auth)');
  });

  it('normalizes Indian phone input for backend authentication', () => {
    expect(normalizePhone('98765 43210')).toBe('+919876543210');
    expect(normalizeIdentity('9876543210')).toEqual({
      type: 'phone',
      value: '+919876543210',
    });
    expect(normalizeIdentity('USER@EXAMPLE.COM')).toEqual({
      type: 'email',
      value: 'user@example.com',
    });
  });
});
