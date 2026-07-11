import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useSessionStore } from '@/stores/session-store';
import { colors, spacing } from '@/theme/tokens';

import { RoleSwitcher } from './role-switcher';
import { Button, Card, Screen, Text } from './ui';

export function DashboardShell({ titleKey, bodyKey }: { titleKey: string; bodyKey: string }) {
  const { t } = useTranslation('dashboard');
  const branch = useSessionStore((state) => state.activeBranch);
  const activeRole = useSessionStore((state) => state.activeRole);
  const signOut = useSessionStore((state) => state.signOut);
  return (
    <Screen>
      <View style={styles.hero}>
        <Text variant="label" color={colors.gold}>
          SNIPBOOK
        </Text>
        <Text variant="display">{t(titleKey)}</Text>
        <Text color={colors.muted}>{t(bodyKey)}</Text>
      </View>
      <Card>
        <Text variant="caption" color={colors.muted}>
          {t('branch')}
        </Text>
        <Text variant="title">{branch?.name ?? '—'}</Text>
      </Card>
      <RoleSwitcher />
      {activeRole === 'customer' ? (
        <Button variant="secondary" onPress={() => router.push('/(customer)/owner-onboarding')}>
          {t('auth:ownerOnboarding')}
        </Button>
      ) : null}
      <Button
        variant="ghost"
        onPress={() => {
          void signOut().then(() => router.replace('/(auth)'));
        }}
      >
        {t('signOut')}
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({ hero: { gap: spacing[3], paddingVertical: spacing[6] } });
