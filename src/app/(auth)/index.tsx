import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Card, Screen, Text } from '@/components/ui';
import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';
import { colors, spacing } from '@/theme/tokens';
import type { UserRole } from '@/types/session';

const roles: UserRole[] = ['customer', 'barber', 'owner', 'admin'];

export default function AuthDashboard() {
  const { t } = useTranslation('dashboard');
  const start = useSessionStore((state) => state.startDevelopmentSession);
  return (
    <Screen>
      <View style={styles.hero}>
        <Text variant="label" color={colors.gold}>
          SNIPBOOK
        </Text>
        <Text variant="display">{t('authTitle')}</Text>
        <Text color={colors.muted}>{t('authBody')}</Text>
      </View>
      <Card>
        {roles.map((role) => (
          <Button
            key={role}
            variant={role === 'customer' ? 'primary' : 'secondary'}
            onPress={() => {
              start(role);
              router.replace(roleHomeHref(role));
            }}
          >
            Continue as {role}
          </Button>
        ))}
      </Card>
    </Screen>
  );
}
const styles = StyleSheet.create({ hero: { gap: spacing[3], paddingTop: spacing[10] } });
