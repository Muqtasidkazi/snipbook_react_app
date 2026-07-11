import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { environment } from '@/config/environment';
import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';
import { spacing } from '@/theme/tokens';
import type { UserRole } from '@/types/session';

import { Button, Card, Text } from './ui';

const developmentRoles: UserRole[] = ['customer', 'barber', 'salon_staff', 'salon_owner'];

export function RoleSwitcher() {
  const { t } = useTranslation('common');
  const activeRole = useSessionStore((state) => state.activeRole);
  const availableRoles = useSessionStore((state) => state.availableRoles);
  const switchRole = useSessionStore((state) => state.switchRole);
  if (environment.appEnv === 'production') return null;

  return (
    <Card>
      <Text variant="label">{t('roleSwitcher')}</Text>
      <View style={styles.roles}>
        {(availableRoles.length ? availableRoles : developmentRoles).map((role) => (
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
