import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { environment } from '@/config/environment';
import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';
import { spacing } from '@/theme/tokens';
import type { UserRole } from '@/types/session';

import { Button, Card, Text } from './ui';

const roles: UserRole[] = ['customer', 'barber', 'owner', 'admin'];

export function RoleSwitcher() {
  const { t } = useTranslation('common');
  const activeRole = useSessionStore((state) => state.activeRole);
  const switchRole = useSessionStore((state) => state.switchRole);
  if (environment.appEnv === 'production') return null;

  return (
    <Card>
      <Text variant="label">{t('roleSwitcher')}</Text>
      <View style={styles.roles}>
        {roles.map((role) => (
          <Button
            key={role}
            variant={activeRole === role ? 'primary' : 'ghost'}
            onPress={() => {
              switchRole(role);
              router.replace(roleHomeHref(role));
            }}
          >
            {role}
          </Button>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({ roles: { gap: spacing[2] } });
